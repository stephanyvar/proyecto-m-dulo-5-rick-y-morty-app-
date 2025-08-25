import { Component } from "react";

class ErrorBoundary extends Component {
    constructor(props) {
    super(props);
    this.state = { hasError: false };
}
    static getDerivedStateFromError() {
    return { hasError: true };
}
    componentDidCatch(error, errorInfo) {
    console.error(error, errorInfo);
}
    render() {
    if (this.state.hasError) {
    return <h2 className="text-red-500">Algo salió mal</h2>;
    }
    return this.props.children;
}
}

export default ErrorBoundary;