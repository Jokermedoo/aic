import { ProjectFile } from '@/types';

/**
 * Parses a markdown response from an AI containing file code blocks.
 * Expected format:
 * `path/to/file.ext`
 * ```language
 * // code content
 * ```
 * @param responseText The raw string response from the AI.
 * @returns An array of ProjectFile objects.
 */
export const parseCodeResponse = (responseText: string): Omit<ProjectFile, 'id' | 'project_id' | 'created_at'>[] => {
  const files: Omit<ProjectFile, 'id' | 'project_id' | 'created_at'>[] = [];
  
  // Regex to capture file path, optional language, and code content
  const fileBlockRegex = /`([^`\n]+)`\s*\n`{3}(\w+)?\n([\s\S]*?)\n`{3}/g;

  let match;
  while ((match = fileBlockRegex.exec(responseText)) !== null) {
    // match[1] is the file path e.g., 'src/index.html'
    // match[2] is the language e.g., 'html' (optional)
    // match[3] is the code content
    const path = match[1].trim();
    const language = match[2] || getLanguageFromPath(path) || 'plaintext';
    const content = match[3].trim();

    if (path && content) {
      files.push({
        path,
        content,
        language,
      });
    }
  }

  return files;
};

const getLanguageFromPath = (path: string): string | null => {
    const extension = path.split('.').pop();
    switch (extension) {
        case 'js':
        case 'jsx':
            return 'javascript';
        case 'ts':
        case 'tsx':
            return 'typescript';
        case 'html':
            return 'html';
        case 'css':
            return 'css';
        case 'json':
            return 'json';
        case 'md':
            return 'markdown';
        default:
            return null;
    }
};
