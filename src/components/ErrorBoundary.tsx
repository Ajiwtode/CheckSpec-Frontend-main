import React from 'react';

interface Props {
    children: React.ReactNode;
}

interface State {
    hasError: boolean;
}

class ErrorBoundary extends React.Component<Props, State> {
    constructor(props: Props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error: any): State {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return <div>Something went wrong. Please refresh.</div>;
        }
        return this.props.children;
    }
}

export default ErrorBoundary;
