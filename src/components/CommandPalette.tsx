import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, ArrowRight, Settings, HelpCircle, FileText, Users, BarChart3 } from 'lucide-react';

const commands = [
  { icon: FileText, label: 'Create new project', shortcut: 'P', category: 'Actions' },
  { icon: Users, label: 'Invite team members', shortcut: 'I', category: 'Actions' },
  { icon: BarChart3, label: 'View analytics', shortcut: 'A', category: 'Navigation' },
  { icon: Settings, label: 'Settings', shortcut: 'S', category: 'Navigation' },
  { icon: HelpCircle, label: 'Help & Support', shortcut: 'H', category: 'Navigation' },
];

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);

  const filteredCommands = commands.filter((cmd) =>
    cmd.label.toLowerCase().includes(search.toLowerCase())
  );

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
      if (isOpen) {
        if (e.key === 'ArrowDown') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
        }
        if (e.key === 'ArrowUp') {
          e.preventDefault();
          setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands.length]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [search]);

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-background/90 backdrop-blur-md z-[100] flex items-start justify-center pt-[20vh] px-4"
        onClick={() => setIsOpen(false)}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="w-full max-w-2xl bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Search Input */}
          <div className="flex items-center gap-3 p-4 border-b border-border">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search commands..."
              className="flex-1 bg-transparent outline-none text-foreground placeholder:text-muted-foreground"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              autoFocus
            />
            <kbd className="px-2 py-1 text-xs bg-muted rounded border border-border">ESC</kbd>
          </div>

          {/* Commands List */}
          <div className="max-h-[400px] overflow-y-auto p-2">
            {filteredCommands.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                No commands found
              </div>
            ) : (
              filteredCommands.map((cmd, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: index * 0.02 }}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    selectedIndex === index
                      ? 'bg-primary/10 text-primary'
                      : 'hover:bg-muted text-foreground'
                  }`}
                  onMouseEnter={() => setSelectedIndex(index)}
                  onClick={() => setIsOpen(false)}
                >
                  <cmd.icon className="h-5 w-5" />
                  <span className="flex-1 text-left">{cmd.label}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{cmd.category}</span>
                    <ArrowRight className="h-4 w-4 opacity-50" />
                  </div>
                </motion.button>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="border-t border-border p-3 flex items-center justify-between text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] border border-border">↑</kbd>
                <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] border border-border">↓</kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] border border-border">↵</kbd>
                to select
              </span>
            </div>
            <div className="flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] border border-border">⌘</kbd>
              <kbd className="px-1.5 py-0.5 bg-muted rounded text-[10px] border border-border">K</kbd>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
