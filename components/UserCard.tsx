// components/UserCard.tsx
'use client'; 

import React, { useState } from 'react';
import Image from 'next/image';
import styles from '../app/style.module.css'; 
// Импорт Font Awesome не нужен здесь, если вы импортировали его в app/layout.tsx или globals.css

// Определяем интерфейс для пропсов
interface UserCardProps {
    name: string;
    title: string;
    followers: number;
    likes: number;
    imageUrl: string;
}

const UserCard: React.FC<UserCardProps> = ({ name, title, followers, likes, imageUrl }) => {
    const [isFollowed, setIsFollowed] = useState(false);

    const handleFollowClick = () => {
        setIsFollowed(!isFollowed);
    };

    return (
        <div className={styles.card}>
            
            {/* 1. Контейнер Изображения с градиентом */}
            <div className={styles['card-image-container']}>
                <Image
                    src={imageUrl || "https://via.placeholder.com/300x400?text=Sophie+Bennett"}
                    alt={`Фото профиля ${name}`}
                    fill={true} 
                    sizes="(max-width: 768px) 100vw, 33vw"
                    style={{ objectFit: 'cover' }}
                    // Ошибка 1: Image - самозакрывающийся тег.
                    className={styles['profile-image']}
                /> 
            </div>

            {/* 2. Содержимое карточки */}
            <div className={styles['card-content']}>
                <h2 className={styles['user-name']}>
                    {name}
                    <span className={styles['verified-icon']} title="Verified">
                        <i className="fas fa-check-circle"></i> 
                    </span>
                </h2>
                
                <p className={styles['user-title']} dangerouslySetInnerHTML={{ __html: title }} />

                <div className={styles['card-stats']}>
                    <span className={styles['stat-item']}>
                        <i className="fas fa-users"></i> {followers}
                    </span>
                    <span className={styles['stat-item']}>
                        <i className="fas fa-heart"></i> {likes}
                    </span>
                </div>
                
                <button 
                    // ИСПРАВЛЕНИЕ ОШИБКИ 2: Вся логика должна быть в одних фигурных скобках
                    className={`${styles['follow-button']} ${isFollowed ? styles.followed : ''}`}
                    onClick={handleFollowClick}
                >
                    {isFollowed ? 'Following' : 'Follow +'}
                </button>
            </div>
            {/* ИСПРАВЛЕНИЕ 3: Закрывающий </div> для .card-content уже был,
               но вы добавили лишний. Код теперь выглядит чисто. */}
        </div> // Закрывающий тег для .card
    );
};

export default UserCard;