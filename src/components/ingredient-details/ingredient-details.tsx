import { FC, useEffect } from 'react';
import { Preloader } from '../ui/preloader';
import { useParams } from 'react-router-dom';
import { IngredientDetailsUI } from '../ui/ingredient-details';
import { useAppDispatch, useAppSelector } from '../../services/store';
import {
  selectSelectedIngredient,
  selectIngredients
} from '../../features/ingredients/selectors';
import {
  getIngredientByID,
  fetchIngredients
} from '../../features/ingredients/ingredientsSlice';

export const IngredientDetails: FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const ingredientData = useAppSelector(selectSelectedIngredient);
  const { ingredients, isLoading } = useAppSelector(selectIngredients);

  useEffect(() => {
    if (!id) return;

    // Если открыли прямую ссылку - сначала загружаем ВСЕ ингредиенты
    if (ingredients.length === 0 && !isLoading) {
      console.log('Loading all ingredients first...');
      dispatch(fetchIngredients())
        .unwrap()
        .then(() => {
          console.log('Ingredients loaded, now finding:', id);
          dispatch(getIngredientByID(id));
        })
        .catch((err) => {
          console.error('Failed to load ingredients:', err);
        });
    } else if (ingredients.length > 0) {
      // Если ингредиенты уже загружены
      console.log('Ingredients already loaded, finding:', id);
      dispatch(getIngredientByID(id));
    }
  }, [id, ingredients, isLoading, dispatch]);

  if (isLoading) {
    return <Preloader />;
  }

  if (!ingredientData && !isLoading) {
    return (
      <div style={{ textAlign: 'center', padding: '40px' }}>
        <p className='text text_type_main-medium'>Ингредиент не найден</p>
        <p className='text text_type_main-default text_color_inactive pt-4'>
          ID: {id}
        </p>
      </div>
    );
  }

  return <IngredientDetailsUI ingredientData={ingredientData!} />;
};
