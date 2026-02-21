import { T } from "gt-next";

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-purple-100 mt-16">
      <div className="max-w-6xl mx-auto px-4 py-8">
        <T>
          <div className="bg-purple-50 border border-purple-200 rounded-lg p-4 mb-8 text-sm text-gray-600 text-center">
            This is an example application built with General Translation to demonstrate internationalization. It is not a real yoga studio or service.
          </div>
        </T>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <T>
            <div className="flex items-center gap-4">
              <a href="https://generaltranslation.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors">General Translation</a>
              <a href="https://www.yogaalliance.org" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors">Yoga Alliance</a>
              <a href="https://www.yogajournal.com" target="_blank" rel="noopener noreferrer" className="hover:text-purple-700 transition-colors">Yoga Journal</a>
            </div>
          </T>
          <T>
            <p>Built with General Translation for Next.js</p>
          </T>
        </div>
      </div>
    </footer>
  );
}
