import { createBrowserRouter } from 'react-router-dom'
import { getRecentDishes } from '@/api/dish.api'
import { RootLayout } from '@/components/layout/RootLayout'
import { InitialPageSkeleton } from '@/components/skeleton/InitialPageSkeleton'
import { ROUTE_PATHS } from '@/config/route-paths'
import { loadDish } from '@/loaders/dish.loader'
import { loadDishesForMeal } from '@/loaders/meal.loader'
import { loadPlannedMeal } from '@/loaders/planned-meal.loader'
import { shouldRevalidateDishes } from '@/loaders/should-revalidate-dishes'
import { loadToday } from '@/loaders/today.loader'
import { loadWeek } from '@/loaders/week.loader'
import { DishPage } from '@/pages/DishPage'
import { ErrorPage } from '@/pages/ErrorPage'
import { IngredientsPage } from '@/pages/IngredientsPage'
import { LibraryPage } from '@/pages/LibraryPage'
import { MealPage } from '@/pages/MealPage'
import { NewDishPage } from '@/pages/NewDishPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PlannedMealPage } from '@/pages/PlannedMealPage'
import { TodayPage } from '@/pages/TodayPage'
import { WeekPage } from '@/pages/WeekPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: ROUTE_PATHS.today,
        element: <TodayPage />,
        loader: loadToday,
        shouldRevalidate: shouldRevalidateDishes,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.meal,
        element: <MealPage />,
        loader: loadDishesForMeal,
        shouldRevalidate: shouldRevalidateDishes,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.ingredients,
        element: <IngredientsPage />,
        loader: getRecentDishes,
        shouldRevalidate: shouldRevalidateDishes,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.week,
        element: <WeekPage />,
        loader: loadWeek,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.plannedMeal,
        element: <PlannedMealPage />,
        loader: loadPlannedMeal,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.library,
        element: <LibraryPage />,
        loader: getRecentDishes,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.newDish,
        element: <NewDishPage />,
        loader: getRecentDishes,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      {
        path: ROUTE_PATHS.dish,
        element: <DishPage />,
        loader: loadDish,
        errorElement: <ErrorPage />,
        hydrateFallbackElement: <InitialPageSkeleton />,
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
])
