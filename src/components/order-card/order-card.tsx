import { FC, memo, useMemo } from 'react';
import { useLocation, Link } from 'react-router-dom'; // ← ДОБАВИЛ Link

import { OrderCardProps } from './type';
import { TIngredient } from '@utils-types';
import { OrderCardUI } from '../ui/order-card';

import { useAppSelector } from '../../services/store';
import { selectIngredients } from '../../features/ingredients/selectors';
import { Preloader } from '@ui';

const maxIngredients = 6;

export const OrderCard: FC<OrderCardProps> = memo(({ order }) => {
  const location = useLocation();

  const { ingredients, isLoading } = useAppSelector(selectIngredients);

  const orderInfo = useMemo(() => {
    if (!ingredients.length) return null;

    const ingredientsInfo = order.ingredients.reduce(
      (acc: TIngredient[], item: string) => {
        const ingredient = ingredients.find(
          (ing: TIngredient) => ing._id === item
        );
        if (ingredient) return [...acc, ingredient];
        return acc;
      },
      []
    );

    const total = ingredientsInfo.reduce((acc, item) => acc + item.price, 0);

    const ingredientsToShow = ingredientsInfo.slice(0, maxIngredients);

    const remains =
      ingredientsInfo.length > maxIngredients
        ? ingredientsInfo.length - maxIngredients
        : 0;

    const date = new Date(order.createdAt);
    return {
      ...order,
      ingredientsInfo,
      ingredientsToShow,
      remains,
      total,
      date
    };
  }, [order, ingredients]);

  if (!orderInfo) return null;

  if (isLoading) return <Preloader />;

  // ВАЖНО: Определи путь в зависимости от контекста
  // Если это лента заказов (/feed) → /feed/:number
  // Если это история заказов профиля → /profile/orders/:number
  const isProfilePage = location.pathname.includes('/profile/orders');
  const orderPath = isProfilePage 
    ? `/profile/orders/${order.number}` 
    : `/feed/${order.number}`;

  return (
    <Link 
      to={orderPath}
      state={{ 
        background: location,
        orderNumber: order.number
      }}
    >
      <OrderCardUI
        orderInfo={orderInfo}
        maxIngredients={maxIngredients}
        locationState={{ background: location }}
      />
    </Link>
  );
});