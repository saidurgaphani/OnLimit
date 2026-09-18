import React from 'react';
import Card from '@/components/ui/course-design-cards';

export const DefaultDemo: React.FC = () => {
  const cardData = [
    {
      id: 1,
      colorClass: 'green',
      date: 'Feb 2, 2026',
      title: 'Emergency Buffer Fund',
      description: '6-Month Liquid Safety Reserve',
      progressPercent: '90%',
      progressValue: '90%',
      imgSrc1: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      imgAlt1: 'User 1',
      imgSrc2: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
      imgAlt2: 'User 2',
      countdownText: '2 weeks left',
    },
    {
      id: 2,
      colorClass: 'orange',
      date: 'Feb 05, 2026',
      title: 'Home Down Payment',
      description: 'Real Estate Investment Goal',
      progressPercent: '35%',
      progressValue: '35%',
      imgSrc1: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
      imgAlt1: 'User 3',
      imgSrc2: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
      imgAlt2: 'User 4',
      countdownText: '14 months left',
    },
    {
      id: 3,
      colorClass: 'blue',
      date: 'March 03, 2026',
      title: 'International Travel Fund',
      description: 'Tokyo & Europe Trip 2026',
      progressPercent: '60%',
      progressValue: '60%',
      imgSrc1: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80',
      imgAlt1: 'User 5',
      imgSrc2: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
      imgAlt2: 'User 6',
      countdownText: '4 months left',
    },
    {
      id: 4,
      colorClass: 'red',
      date: 'March 08, 2026',
      title: 'Retirement Portfolio SIP',
      description: 'Long-term Wealth Growth',
      progressPercent: '20%',
      progressValue: '20%',
      imgSrc1: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
      imgAlt1: 'Erik Longman',
      imgSrc2: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
      imgAlt2: 'Jane Doe',
      countdownText: '5 years left',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {cardData.map((card) => (
        <Card key={card.id} data={card} />
      ))}
    </div>
  );
};

export default DefaultDemo;
