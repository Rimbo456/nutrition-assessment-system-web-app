// index.d.ts
// Định nghĩa các type dùng chung toàn app

export type User = {
  id: string;
  name: string;
  email: string;
};

export type NutritionInfo = {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
};
