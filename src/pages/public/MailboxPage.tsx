import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Mail,
  MessageSquare,
  RefreshCw,
  Search,
  Trash2,
  ArrowLeft,
  Inbox,
  Code2,
  FileText,
} from 'lucide-react';
import { apiClient } from '@/api/client';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

interface MailboxItem {
  _id: string;
  emailRef: string;
  channel: 'Email' | 'SMS';
  from: string;
  to: string[];
  subject: string;
  text: string;
  html: string;
  createdAt: string;
}

export const MailboxPage: React.FC = () => {
  const [messages, setMessages] = useState<MailboxItem[]>([]);
  const [total, setTotal] = useState<number>(0);
  const [channelFilter, setChannelFilter] = useState<'ALL' | 'Email' | 'SMS'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'html' | 'text'>('html');
  const [autoRefresh, setAutoRefresh] = useState<boolean>(true);
  const [loading, setLoading] = useState<boolean>(true);
  const [clearing, setClearing] = useState<boolean>(false);

  const fetchMessages = useCallback(
    async (silent = false) => {
      try {
        if (!silent) setLoading(true);
        const res = await apiClient.get<{
          success: boolean;
          data: { messages: MailboxItem[]; total: number };
        }>('/mailbox', {
          params: {
            channel: channelFilter,
            search: searchQuery.trim() || undefined,
            limit: 80,
          },
        });
        if (res.data?.success && res.data.data) {
          const list = res.data.data.messages || [];
          setMessages(list);
          setTotal(res.data.data.total || 0);
          setSelectedId((prev) =>
            prev && list.some((m) => m._id === prev) ? prev : list[0]?._id || null,
          );
        }
      } catch {
        // Silent retry on next poll
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [channelFilter, searchQuery],
  );

  useEffect(() => {
    void fetchMessages(false);
  }, [fetchMessages]);

  useEffect(() => {
    if (!autoRefresh) return;
    const timer = window.setInterval(() => {
      void fetchMessages(true);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [autoRefresh, fetchMessages]);

  const handleClearAll = async () => {
    setClearing(true);
    try {
      await apiClient.delete('/mailbox');
      setMessages([]);
      setTotal(0);
      setSelectedId(null);
    } finally {
      setClearing(false);
    }
  };

  const selectedMessage = useMemo(
    () => messages.find((m) => m._id === selectedId) || null,
    [messages, selectedId],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#eef3fb]/60 dark:bg-[#050b18]/80 text-foreground p-3 sm:p-5 gap-3">
      {/* Top Toolbar */}
      <header className="liquid-glass-surface rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" className="h-8 w-8 rounded-xl">
            <Link to="/" title="Back to ParkEase">
              <ArrowLeft className="h-4 w-4" />
            </Link>
          </Button>
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-xl bg-primary/15 border border-primary/35 flex items-center justify-center text-primary">
              <Inbox className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-extrabold tracking-tight">
                  ParkEase Mailbox
                </h1>
                <Badge variant="outline" className="text-[10px] font-mono">
                  {total} Messages
                </Badge>
              </div>
              <p className="text-[11px] text-muted-foreground">
                Live Email &amp; Mobile SMS OTP Inspector
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Channel Filter */}
          <div className="inline-flex items-center rounded-xl border border-white/45 dark:border-white/15 bg-white/40 dark:bg-white/[0.06] p-0.5 text-xs">
            {(['ALL', 'Email', 'SMS'] as const).map((ch) => (
              <button
                key={ch}
                type="button"
                onClick={() => setChannelFilter(ch)}
                className={cn(
                  'px-2.5 py-1 rounded-lg font-semibold transition-all cursor-pointer',
                  channelFilter === ch
                    ? 'bg-primary text-primary-foreground shadow-xs'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {ch === 'ALL' ? 'All' : ch}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative w-56 sm:w-64">
            <Search className="h-3.5 w-3.5 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search email, phone, OTP..."
              className="pl-8 h-8 text-xs"
            />
          </div>

          <Button
            type="button"
            variant={autoRefresh ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setAutoRefresh((v) => !v)}
            className="h-8 text-xs gap-1.5 cursor-pointer"
          >
            <RefreshCw className={cn('h-3.5 w-3.5', autoRefresh && 'animate-spin')} />
            {autoRefresh ? 'Live (5s)' : 'Paused'}
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => void fetchMessages(false)}
            className="h-8 text-xs cursor-pointer"
          >
            Refresh
          </Button>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={clearing || messages.length === 0}
            onClick={() => void handleClearAll()}
            className="h-8 text-xs text-rose-500 hover:text-rose-400 border-rose-500/35 gap-1 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            Clear
          </Button>
        </div>
      </header>

      {/* Main Two-Pane Inbox */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-3 min-h-[75vh]">
        {/* Left Pane: Message List */}
        <div className="lg:col-span-4 liquid-glass-surface rounded-2xl flex flex-col overflow-hidden">
          <div className="px-4 py-2.5 border-b border-white/30 dark:border-white/10 text-xs font-bold text-muted-foreground uppercase tracking-wider">
            Inbox ({messages.length})
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-white/25 dark:divide-white/10 max-h-[75vh]">
            {loading && messages.length === 0 ? (
              <div className="p-8 text-center text-xs text-muted-foreground">
                Loading messages...
              </div>
            ) : messages.length === 0 ? (
              <div className="p-10 text-center space-y-2 text-xs text-muted-foreground">
                <Inbox className="h-8 w-8 mx-auto opacity-45" />
                <p className="font-semibold text-foreground">No messages captured yet</p>
                <p>
                  Trigger an Email OTP, Mobile OTP, or facility notification to inspect it here.
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const isSelected = msg._id === selectedId;
                return (
                  <button
                    key={msg._id}
                    type="button"
                    onClick={() => setSelectedId(msg._id)}
                    className={cn(
                      'w-full text-left p-3.5 transition-colors cursor-pointer space-y-1.5',
                      isSelected
                        ? 'bg-primary/12 border-l-4 border-l-primary'
                        : 'hover:bg-white/30 dark:hover:bg-white/[0.04]',
                    )}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <Badge
                        variant="outline"
                        className={cn(
                          'text-[10px] gap-1 backdrop-blur-md',
                          msg.channel === 'SMS'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/40'
                            : 'bg-sky-500/15 text-sky-600 dark:text-sky-300 border-sky-400/40',
                        )}
                      >
                        {msg.channel === 'SMS' ? (
                          <MessageSquare className="h-2.5 w-2.5" />
                        ) : (
                          <Mail className="h-2.5 w-2.5" />
                        )}
                        {msg.channel}
                      </Badge>
                      <span className="text-[10px] font-mono text-muted-foreground">
                        {new Date(msg.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                          second: '2-digit',
                        })}
                      </span>
                    </div>
                    <p className="text-xs font-bold text-foreground truncate">{msg.subject}</p>
                    <p className="text-[11px] text-muted-foreground truncate">
                      To: {msg.to.join(', ')}
                    </p>
                  </button>
                );
              })
            )}
          </div>
        </div>

        {/* Right Pane: Message Viewer */}
        <div className="lg:col-span-8 liquid-glass-surface rounded-2xl flex flex-col overflow-hidden">
          {selectedMessage ? (
            <>
              <div className="p-4 border-b border-white/30 dark:border-white/10 flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <h2 className="text-base font-extrabold text-foreground break-words">
                    {selectedMessage.subject}
                  </h2>
                  <div className="text-xs text-muted-foreground space-y-0.5">
                    <p>
                      <span className="font-semibold text-foreground/80">From:</span>{' '}
                      {selectedMessage.from}
                    </p>
                    <p>
                      <span className="font-semibold text-foreground/80">To:</span>{' '}
                      {selectedMessage.to.join(', ')}
                    </p>
                    <p>
                      <span className="font-semibold text-foreground/80">Received:</span>{' '}
                      {new Date(selectedMessage.createdAt).toLocaleString()}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center rounded-xl border border-white/45 dark:border-white/15 bg-white/40 dark:bg-white/[0.06] p-0.5 text-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => setViewMode('html')}
                    className={cn(
                      'px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 cursor-pointer',
                      viewMode === 'html'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    HTML
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('text')}
                    className={cn(
                      'px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 cursor-pointer',
                      viewMode === 'text'
                        ? 'bg-primary text-primary-foreground'
                        : 'text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Text
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-white dark:bg-slate-950/60 overflow-hidden">
                {viewMode === 'html' && selectedMessage.html ? (
                  <iframe
                    title={selectedMessage.subject}
                    sandbox=""
                    srcDoc={selectedMessage.html}
                    className="w-full h-full min-h-[560px] border-0 bg-white"
                  />
                ) : (
                  <pre className="p-5 text-xs font-mono text-foreground whitespace-pre-wrap break-words overflow-y-auto h-full">
                    {selectedMessage.text || '(No text content)'}
                  </pre>
                )}
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-xs text-muted-foreground p-12 space-y-2">
              <Mail className="h-10 w-10 opacity-40" />
              <p className="font-semibold text-foreground">Select a message to inspect</p>
              <p>Formatted HTML emails and SMS OTPs appear here automatically.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MailboxPage;
