// app/page.tsx
import UserCard from '../components/UserCard';

// Подключение Font Awesome 
// В App Router лучше делать это в app/layout.tsx, но для простоты оставим здесь


export default function Home() {
  const sophieData = {
    name: 'Sophie Bennett',
    title: 'Product Designer who focuses<br/>on <strong>simplicity</strong> & <strong>usability</strong>.',
    followers: 312,
    likes: 48,
    imageUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2000&auto=format&fit=crop',
  };

  return (
    // Используем классы Tailwind для центрирования (т.к. вы выбрали Recommended Defaults)
    <div className="flex justify-center items-center min-h-screen bg-gray-100 gap-8 p-4">
      
      {/* Первая карточка */}
      <UserCard {...sophieData} />
      
      {/* Вторая карточка */}
      <UserCard {...sophieData} />
    </div>
  );
}