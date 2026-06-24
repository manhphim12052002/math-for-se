import { type ErrorInfo, Component, type ReactNode } from 'react';
import {
  SandpackProvider,
  SandpackCodeEditor,
  SandpackConsole,
  SandpackLayout,
  SandpackPreview,
} from '@codesandbox/sandpack-react';
import { CodePlaygroundHeader } from './code-playground-header';
import { CodePlaygroundFallback } from './code-playground-fallback';
import { getPreset, type PresetName } from './code-playground-presets';
import { cn } from '@/lib/utils';

interface PlaygroundFile {
  code: string;
  hidden?: boolean;
  active?: boolean;
  readOnly?: boolean;
}

interface Props {
  /** Single code string or multi-file map */
  code: string | Record<string, PlaygroundFile>;
  template?: PresetName;
  title?: string;
  showConsole?: boolean;
  showPreview?: boolean;
  editorHeight?: number;
  readOnly?: boolean;
  className?: string;
}

// ---------------------------------------------------------------------------
// Error boundary — catches Sandpack failures (CDN unreachable, runtime crash)
// ---------------------------------------------------------------------------
interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

class SandpackErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  // Intentionally silent — fallback UI communicates the failure to the user
  componentDidCatch(_error: Error, _info: ErrorInfo) {}

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

// ---------------------------------------------------------------------------
// Main component
// ---------------------------------------------------------------------------
export function CodePlayground({
  code,
  template = 'vanilla',
  title,
  showConsole = true,
  showPreview = false,
  editorHeight = 300,
  readOnly = false,
  className,
}: Props) {
  const preset = getPreset(template);

  // Normalize to file map expected by SandpackProvider
  const files: Record<string, PlaygroundFile> =
    typeof code === 'string'
      ? { [preset.mainFile]: { code, active: true } }
      : code;

  // Pull initial code for fallback display
  const initialCode: string =
    typeof code === 'string'
      ? code
      : (code[Object.keys(code)[0]]?.code ?? '');

  const fallback = (
    <CodePlaygroundFallback
      code={initialCode}
      title={title}
      language={preset.language}
      className={className}
    />
  );

  const consoleHeight = Math.min(editorHeight * 0.4, 150);

  return (
    <div className={cn('my-8 rounded-lg border border-border overflow-hidden', className)}>
      {title && <CodePlaygroundHeader title={title} template={template} />}
      <SandpackErrorBoundary fallback={fallback}>
        <SandpackProvider
          template={preset.sandpackTemplate}
          files={files}
          theme="dark"
          options={{
            recompileMode: 'delayed',
            recompileDelay: 500,
          }}
        >
          <SandpackLayout>
            <SandpackCodeEditor
              showLineNumbers
              showTabs={Object.keys(files).length > 1}
              readOnly={readOnly}
              style={{ height: editorHeight }}
            />
            {showPreview && <SandpackPreview style={{ height: editorHeight }} />}
            {showConsole && !showPreview && (
              <SandpackConsole style={{ height: consoleHeight }} />
            )}
          </SandpackLayout>
        </SandpackProvider>
      </SandpackErrorBoundary>
    </div>
  );
}
