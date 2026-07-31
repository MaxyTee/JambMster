import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import LandingPage from "./pages/LandingPage";
import LessonsPage from "./pages/StudentPage/LessonPage";
import NotePage from "./pages/StudentPage/NotePage";
import NoteFoundPage from "./pages/NoteFoundPage";
import PracticeQuestions from "./pages/StudentPage/CBTPracticePage";
import ResultsPage from "./pages/StudentPage/ResultPage";
import Overview from "./pages/StudentPage/OverviewPage";
import LoginPage from "./pages/AuthPage/LoginPage";
import ExamSetup from "./pages/StudentPage/ExamSetup";
import SignupPage from "./pages/AuthPage/SignupPage";
import Lessons from "./pages/MainLessonPage";
import About from "./pages/About";
import Contact from "./pages/Contact";

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <LandingPage /> },
    { path: "/Lessons", element: <Lessons /> },
    { path: "/About", element: <About /> },
    { path: "/Contact", element: <Contact /> },

    { path: "*", element: <NoteFoundPage /> },
    { path: "/dashboard", element: <Overview /> },
    { path: "/lessonPage", element: <LessonsPage /> },
    { path: "/notePage", element: <NotePage /> },
    { path: "/practiceQuestions", element: <PracticeQuestions /> },
    { path: "/examSetup", element: <ExamSetup /> },
    { path: "/resultsPage", element: <ResultsPage /> },
    { path: "/Login", element: <LoginPage /> },
    { path: "/Sign", element: <SignupPage /> },
  ]);
  return <RouterProvider router={router} />;
}

export default App;
