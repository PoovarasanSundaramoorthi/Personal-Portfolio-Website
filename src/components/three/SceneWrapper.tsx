"use client";

import React, { Component, ReactNode } from "react";
import { useWebGLSupport } from "@/hooks/useSceneCapabilities";

interface ErrorBoundaryProps {
  fallback: ReactNode;
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class WebGLErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

interface SceneWrapperProps {
  fallback: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function SceneWrapper({ fallback, children, className }: SceneWrapperProps) {
  const webglSupported = useWebGLSupport();

  if (!webglSupported) {
    return <>{fallback}</>;
  }

  return (
    <WebGLErrorBoundary fallback={fallback}>
      <div className={className}>{children}</div>
    </WebGLErrorBoundary>
  );
}

