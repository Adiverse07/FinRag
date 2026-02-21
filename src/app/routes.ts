import { createBrowserRouter, redirect } from 'react-router';
import RootLayout from './RootLayout';
import HomePage from './pages/HomePage';
import PortfolioPage from './pages/PortfolioPage';
import DocumentsPage from './pages/DocumentsPage';
import AnalysisPage from './pages/AnalysisPage';
import MarketPage from './pages/MarketPage';
import InsightsPage from './pages/InsightsPage';
import WatchlistPage from './pages/WatchlistPage';
import ScreenerPage from './pages/ScreenerPage';
import ComparePage from './pages/ComparePage';
import AlertsPage from './pages/AlertsPage';
import SettingsPage from './pages/SettingsPage';
import NotFoundPage from './pages/NotFoundPage';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: 'dashboard',
        loader: () => redirect('/'),
      },
      {
        path: 'portfolio',
        Component: PortfolioPage,
      },
      {
        path: 'holdings',
        loader: () => redirect('/portfolio'),
      },
      {
        path: 'documents',
        Component: DocumentsPage,
      },
      {
        path: 'docs',
        loader: () => redirect('/documents'),
      },
      {
        path: 'upload',
        loader: () => redirect('/documents'),
      },
      {
        path: 'analysis',
        Component: AnalysisPage,
      },
      {
        path: 'chat',
        loader: () => redirect('/analysis'),
      },
      {
        path: 'query',
        loader: () => redirect('/analysis'),
      },
      {
        path: 'market',
        Component: MarketPage,
      },
      {
        path: 'stocks',
        loader: () => redirect('/market'),
      },
      {
        path: 'data',
        loader: () => redirect('/market'),
      },
      {
        path: 'insights',
        Component: InsightsPage,
      },
      {
        path: 'analytics',
        loader: () => redirect('/insights'),
      },
      {
        path: 'watchlist',
        Component: WatchlistPage,
      },
      {
        path: 'watch',
        loader: () => redirect('/watchlist'),
      },
      {
        path: 'screener',
        Component: ScreenerPage,
      },
      {
        path: 'filter',
        loader: () => redirect('/screener'),
      },
      {
        path: 'compare',
        Component: ComparePage,
      },
      {
        path: 'comparison',
        loader: () => redirect('/compare'),
      },
      {
        path: 'alerts',
        Component: AlertsPage,
      },
      {
        path: 'notifications',
        loader: () => redirect('/alerts'),
      },
      {
        path: 'settings',
        Component: SettingsPage,
      },
      {
        path: 'config',
        loader: () => redirect('/settings'),
      },
      {
        path: '*',
        Component: NotFoundPage,
      },
    ],
  },
]);