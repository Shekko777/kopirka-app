import { RouterProvider } from "react-router-dom";

import { ThemeProvider } from "features/theme/ThemeProvider";
import router from "app/routes";

/*
  Слой app отвечает за «сборку» приложения: какие провайдеры оборачивают дерево
  и какая у него карта роутов. Никакой разметки конкретных экранов здесь нет.
  ThemeProvider стоит выше роутера, чтобы тема не сбрасывалась при переходах.
*/
export default function App() {
  return (
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
