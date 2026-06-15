interface Props {
    name: string
    role: string
    text: string
    avatar: string
    stars: number
}

export default function TestimonialCard({ name, role, text, avatar, stars }: Readonly<Props>) {
    return (
        <div className="testimonial-card">
            <div className="testimonial-stars">
                {Array.from({ length: 5 }).map((_, i) => (
                    <i key={i} className={i < stars ? 'fas fa-star' : 'far fa-star'} />
                ))}
            </div>
            <p className="testimonial-text">"{text}"</p>
            <div className="testimonial-author">
                <img src={avatar} alt={name} className="testimonial-avatar" loading="lazy" />
                <div>
                    <div className="testimonial-name">{name}</div>
                    <div className="testimonial-role">{role}</div>
                </div>
            </div>
        </div>
    )
}