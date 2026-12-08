import { Component, type ErrorInfo, type ReactNode } from 'react';

interface State {
  error: Error | null;
}

/** Перехоплює помилки рендерингу дочірніх компонентів */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Помилка рендерингу:', error, info.componentStack);
  }

  render() {
    if (this.state.error) {
      return (
        <div
          role="alert"
          className="m-6 rounded-xl border border-red-300 bg-red-50 p-6 text-red-800 dark:bg-red-950 dark:text-red-200"
        >
          <h2 className="text-lg font-semibold">Щось пішло не так</h2>
          <p className="mt-1 text-sm">{this.state.error.message}</p>
          <button className="mt-4 underline" onClick={() => this.setState({ error: null })}>
            Спробувати ще раз
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
