export interface MenuItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'tea' | 'dessert';
}

export const menuItems: MenuItem[] = [
  {
    id: 1,
    name: 'Эспрессо',
    description: 'Крепкий и насыщенный кофе из свежемолотых зерен.',
    price: 180,
    category: 'coffee',
  },
  {
    id: 2,
    name: 'Капучино',
    description: 'Идеальный баланс эспрессо, молока и молочной пенки.',
    price: 220,
    category: 'coffee',
  },
  {
    id: 3,
    name: 'Латте',
    description: 'Нежный кофейный напиток с большим количеством молока.',
    price: 240,
    category: 'coffee',
  },
  {
    id: 4,
    name: 'Чай зеленый',
    description: 'Ароматный зеленый чай с легкими травяными нотами.',
    price: 150,
    category: 'tea',
  },
  {
    id: 5,
    name: 'Тирамису',
    description: 'Итальянский десерт с кофе и сыром маскарпоне.',
    price: 320,
    category: 'dessert',
  },
  {
    id: 6,
    name: 'Круассан',
    description: 'Слоеный круассан с шоколадной начинкой.',
    price: 160,
    category: 'dessert',
  },
];