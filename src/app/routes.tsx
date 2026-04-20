import { createBrowserRouter } from "react-router";
import { Root } from "./components/Root";
import { SplashScreen } from "./components/SplashScreen";
import { HomeScreen } from "./components/HomeScreen";
import { AnalysisScreen } from "./components/AnalysisScreen";
import { ResultScreen } from "./components/ResultScreen";
import { DetailScreen } from "./components/DetailScreen";
import { HistoryScreen } from "./components/HistoryScreen";
import { ProfileScreen } from "./components/ProfileScreen";
import { AuthScreen } from "./components/AuthScreen";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: SplashScreen },
      { path: "auth", Component: AuthScreen },
      { path: "home", Component: HomeScreen },
      { path: "analysis", Component: AnalysisScreen },
      { path: "result/:type", Component: ResultScreen },
      { path: "detail", Component: DetailScreen },
      { path: "dashboard", Component: HistoryScreen },
      { path: "profile", Component: ProfileScreen },
    ],
  },
]);
