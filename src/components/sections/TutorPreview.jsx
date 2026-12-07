/* eslint-disable react/prop-types */
import { FaStar } from 'react-icons/fa';
import { FiImage } from 'react-icons/fi';

/** Read-only preview of how a tutorial card will look in Find Tutors. */
const TutorPreview = ({ name, language, price, description, photo, review = 0 }) => {
    const hasLanguage = language && language !== 'Select A Language';
    return (
        <div aria-label="Listing preview" className="overflow-hidden rounded-2xl border border-base-300 bg-base-100">
            <div className="relative aspect-[4/3] bg-base-200">
                {photo
                    ? <img src={photo} alt="" className="h-full w-full object-cover" onError={e => { e.currentTarget.style.display = 'none'; }} />
                    : <div className="grid h-full place-items-center text-base-content/35"><FiImage size={36} aria-hidden="true" /></div>}
                {hasLanguage && <span className="absolute left-3 top-3 rounded-full bg-base-100/90 px-3 py-1 text-xs font-semibold backdrop-blur">{language}</span>}
            </div>
            <div className="p-5">
                <p className="font-display text-lg font-semibold">{name || 'Your name'}</p>
                <p className={`mt-2 line-clamp-3 text-sm leading-relaxed ${description ? 'text-base-content/70' : 'text-base-content/40'}`}>
                    {description || 'Your description will appear here.'}
                </p>
                <div className="mt-4 flex items-center gap-4 border-t border-base-300 pt-4 text-sm">
                    <span className="font-display text-lg font-bold">${price || '0'}</span>
                    <span className="flex items-center gap-1 text-base-content/70"><FaStar className="text-warning" aria-hidden="true" /> {review}</span>
                </div>
            </div>
        </div>
    );
};

export default TutorPreview;
