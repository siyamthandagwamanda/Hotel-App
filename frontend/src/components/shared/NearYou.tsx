import { useAppSelector } from '../../hooks/storeHooks';
import { useFavourites } from '../../hooks/useFavourites';
import '../../styles/NearYou.css';

interface NearYouProps {
  onOpenHotel: (hotelId: number) => void;
  onClose: () => void;
  onRetry: () => void;
}

// Stays closest to the visitor, nearest first
export function NearYou({ onOpenHotel, onClose, onRetry }: NearYouProps) {
  const { hotels, status, error } = useAppSelector((state) => state.near);
  const { savedIds, toggle: toggleSaved } = useFavourites();

  return (
    <section className="near" aria-label="Stays near you">
      <div className="near-head">
        <h2 className="near-title">Stays near you</h2>
        <button type="button" className="near-close" onClick={onClose}>
          Back to the deck
        </button>
      </div>

      {status === 'loading' && <p className="near-message">Finding where you are...</p>}

      {status === 'error' && (
        <div className="near-message">
          <p>{error}</p>
          <button type="button" className="near-retry" onClick={onRetry}>
            Try again
          </button>
        </div>
      )}

      {status === 'ready' && hotels.length === 0 && <p className="near-message">No stays found near you yet.</p>}

      {status === 'ready' && hotels.length > 0 && (
        <div className="near-grid">
          {hotels.map((hotel) => (
            <article key={hotel.id} className="deck-card" onClick={() => onOpenHotel(hotel.id)}>
              <div className="deck-card-media">
                {hotel.images.length > 0 && (
                  <img className="deck-card-img" src={hotel.images[0].url} alt={hotel.images[0].alt || hotel.name} loading="lazy" />
                )}
                <button
                  type="button"
                  className="deck-card-heart"
                  aria-label={savedIds.includes(hotel.id) ? 'Remove from favourites' : 'Save to favourites'}
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleSaved(hotel.id);
                  }}
                >
                  {savedIds.includes(hotel.id) ? '♥' : '♡'}
                </button>
              </div>
              <div className="deck-card-body">
                <span className="deck-card-name">{hotel.name}</span>
                <span className="deck-card-price">R{(hotel.fromPriceCents / 100).toLocaleString('en-ZA')}</span>
                <span className="deck-card-meta">
                  {hotel.city} · {hotel.distanceKm} km away
                </span>
                <span className="deck-card-night">/ night</span>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}

export default NearYou;