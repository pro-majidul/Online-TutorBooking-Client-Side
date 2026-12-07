/* eslint-disable react/prop-types */
import { FaStar } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TutorCard = ({ tutor }) => {
    const { _id, photo, name, language, description, price, review } = tutor;

    return (
        <article className="group flex flex-col overflow-hidden rounded-2xl border border-base-300 bg-base-100 transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-20px_rgba(90,63,214,0.45)]">
            <div className="relative aspect-[4/3] overflow-hidden bg-base-200">
                <img
                    src={photo}
                    alt={name ? `${name}, ${language} tutor` : ''}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-base-100/90 px-3 py-1 text-xs font-semibold text-base-content backdrop-blur">
                    {language}
                </span>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-lg font-semibold leading-snug">{name}</h3>
                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-base-content/70">
                    {description}
                </p>

                <div className="mt-4 flex items-center justify-between border-t border-base-300 pt-4">
                    <div className="flex items-center gap-4 text-sm">
                        {price !== undefined && (
                            <span><span className="font-display text-lg font-bold">${price}</span></span>
                        )}
                        <span className="flex items-center gap-1 text-base-content/70" title="Reviews">
                            <FaStar className="text-warning" aria-hidden="true" /> {review}
                        </span>
                    </div>
                    <Link to={`/tutor/${_id}`} className="btn btn-primary btn-sm">
                        View tutor
                    </Link>
                </div>
            </div>
        </article>
    );
};

export default TutorCard;
