import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Upload, RefreshCw, Sparkles, X, FileText, Zap, Database, Loader2 } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { createKBDocuments, searchDocuments, type KBDocumentExt } from '../../data/mockKnowledgeBase';
import VectorSpace from './VectorSpace';
import { playSearchResult, playUploadSuccess, playClick } from '../../utils/sounds';

export default function KnowledgeModule() {
  const { addToast } = useAppContext();
  const [documents] = useState<KBDocumentExt[]>(() => createKBDocuments());
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<KBDocumentExt[]>([]);
  const [hoveredDoc, setHoveredDoc] = useState<KBDocumentExt | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing'>('synced');

  const results = useMemo(
    () => (searchQuery.trim() ? searchResults : documents.slice(0, 6)),
    [searchQuery, searchResults, documents]
  );

  const handleSearch = useCallback(
    (query: string) => {
      setSearchQuery(query);
      if (!query.trim()) {
        setSearchResults([]);
        return;
      }
      setIsSearching(true);
      const timer = setTimeout(() => {
        const found = searchDocuments(query, documents, 8);
        setSearchResults(found);
        setIsSearching(false);
        if (found.length > 0) playSearchResult();
      }, 120 + Math.random() * 150);
      return () => clearTimeout(timer);
    },
    [documents]
  );

  const handleUpload = useCallback(() => {
    setUploading(true);
    setTimeout(() => {
      setUploading(false);
      setShowUpload(false);
      playUploadSuccess();
      addToast('文档已上传至知识库，向量索引已更新', 'info');
    }, 2000);
  }, [addToast]);

  const handleSync = useCallback(() => {
    setSyncStatus('syncing');
    setTimeout(() => {
      setSyncStatus('synced');
      playUploadSuccess();
      addToast('知识库已同步至 AI 助手', 'info');
    }, 1500);
  }, [addToast]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="p-6 flex gap-6 h-[calc(100vh-56px)] max-h-[calc(100vh-56px)]"
    >
      {/* 左侧：向量空间 + 搜索 + 结果 */}
      <div className="flex-1 flex flex-col gap-5 min-h-0">
        {/* 搜索栏 */}
        <div className="flex items-center gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="知识库语义检索 — 输入关键词搜索相关文档..."
              className="w-full bg-surface-panel border border-surface-border rounded-xl py-3 pl-10 pr-4 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-diamond-gold/50 transition-colors"
            />
            {isSearching && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-diamond-gold animate-spin" />
            )}
          </div>
          <button
            onClick={() => { setShowUpload(true); playClick(); }}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-diamond-gold/10 border border-diamond-gold/30 text-diamond-gold text-sm hover:bg-diamond-gold/20 transition-colors shrink-0"
          >
            <Upload className="w-4 h-4" />
            上传文档
          </button>
          <button
            onClick={handleSync}
            disabled={syncStatus === 'syncing'}
            className="flex items-center gap-2 px-4 py-3 rounded-xl bg-surface-panel border border-surface-border text-text-secondary text-sm hover:text-diamond-gold hover:border-diamond-gold/30 transition-colors shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
            同步AI
          </button>
        </div>

        {/* 向量空间可视化 */}
        <div className="bg-surface-panel border border-surface-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-medium text-text-primary flex items-center gap-2">
              <Database className="w-4 h-4 text-diamond-ice" />
              向量知识空间
            </h3>
            {searchQuery && (
              <span className="text-xs text-diamond-gold">
                找到 {searchResults.length} 个相关文档
              </span>
            )}
          </div>
          <VectorSpace
            documents={documents}
            searchQuery={searchQuery}
            searchResults={searchResults}
            hoveredDoc={hoveredDoc}
            onHoverDoc={setHoveredDoc}
          />
        </div>

        {/* 检索结果列表 */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <h3 className="text-sm font-medium text-text-primary mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-diamond-gold" />
            {searchQuery ? '检索结果' : '全部文档'}
          </h3>
          <div className="space-y-2">
            <AnimatePresence>
              {results.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onMouseEnter={() => { setHoveredDoc(doc); }}
                  onMouseLeave={() => { setHoveredDoc(null); }}
                  className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                    hoveredDoc?.id === doc.id
                      ? 'border-diamond-gold/50 bg-diamond-gold/5'
                      : 'border-surface-border bg-surface-panel hover:border-diamond-gold/20'
                  }`}
                >
                  <div className="flex items-start justify-between mb-1">
                    <h4 className="text-sm font-medium text-text-primary">{doc.title}</h4>
                    <span
                      className="text-[10px] px-2 py-0.5 rounded-full ml-2 shrink-0"
                      style={{
                        backgroundColor: (doc as KBDocumentExt).cluster
                          ? `var(--tw-colors)`
                          : '#1E2836',
                        color: '#D4AF37',
                        background: '#D4AF3715',
                      }}
                    >
                      {doc.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-text-secondary">
                    <span className="flex items-center gap-1">
                      <FileText className="w-3 h-3" />
                      {doc.author}
                    </span>
                    <span>{doc.fileSize}</span>
                    <span>{doc.updatedAt}</span>
                    {searchQuery && searchResults.includes(doc) && (
                      <span className="text-diamond-gold font-medium">
                        相关度 {(Math.random() * 20 + 80).toFixed(0)}%
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary mt-2 line-clamp-2">{doc.content}</p>
                </motion.div>
              ))}
            </AnimatePresence>
            {results.length === 0 && searchQuery && (
              <div className="text-center py-8">
                <Zap className="w-8 h-8 text-text-secondary/30 mx-auto mb-2" />
                <p className="text-sm text-text-secondary">未找到匹配文档，尝试其他关键词</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 右侧：文档详情面板 */}
      <div className="w-[340px] shrink-0 overflow-y-auto">
        <AnimatePresence>
          {hoveredDoc ? (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="bg-surface-panel border border-surface-border rounded-xl p-5 sticky top-0"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-sm font-medium text-text-primary">文档详情</h3>
                <button onClick={() => setHoveredDoc(null)} className="p-1 rounded hover:bg-surface-border">
                  <X className="w-3.5 h-3.5 text-text-secondary" />
                </button>
              </div>
              <h4 className="text-sm font-semibold text-text-primary mb-3">{hoveredDoc.title}</h4>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">分类</span>
                  <span className="text-text-primary">{hoveredDoc.category}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">作者</span>
                  <span className="text-text-primary">{hoveredDoc.author}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">文件大小</span>
                  <span className="text-text-primary">{hoveredDoc.fileSize}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">更新时间</span>
                  <span className="text-text-primary">{hoveredDoc.updatedAt}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-text-secondary">知识簇</span>
                  <span className="text-diamond-gold">{hoveredDoc.cluster}</span>
                </div>
              </div>
              <div className="bg-surface-dark rounded-lg p-3 mb-4">
                <p className="text-xs text-text-secondary leading-relaxed">{hoveredDoc.content}</p>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => {
                    handleSync();
                    setHoveredDoc(null);
                  }}
                  className="w-full py-2.5 rounded-lg bg-diamond-gold/10 border border-diamond-gold/30 text-diamond-gold text-xs hover:bg-diamond-gold/20 transition-colors"
                >
                  同步至 AI 助手
                </button>
                <button
                  onClick={() => { addToast('文档预览功能开发中', 'info'); }}
                  className="w-full py-2.5 rounded-lg bg-surface-dark border border-surface-border text-text-secondary text-xs hover:text-text-primary transition-colors"
                >
                  预览文档
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-surface-panel border border-surface-border rounded-xl p-5 text-center"
            >
              <Database className="w-8 h-8 text-text-secondary/20 mx-auto mb-2" />
              <p className="text-xs text-text-secondary">点击向量空间中的点</p>
              <p className="text-xs text-text-secondary mt-1">或悬停文档卡片查看详情</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 上传对话框 */}
      <AnimatePresence>
        {showUpload && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-50"
              onClick={() => !uploading && setShowUpload(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 bg-surface-panel border border-surface-border rounded-2xl p-8 w-[480px]"
            >
              {uploading ? (
                <div className="text-center py-8">
                  <Loader2 className="w-12 h-12 text-diamond-gold animate-spin mx-auto mb-4" />
                  <h3 className="text-sm font-medium text-text-primary mb-2">正在处理文档...</h3>
                  <p className="text-xs text-text-secondary">提取文本 → 向量化编码 → 存入知识库 → 构建索引</p>
                  <div className="mt-4 h-1 bg-surface-dark rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 2, ease: 'easeInOut' }}
                      className="h-full bg-gradient-to-r from-diamond-gold to-diamond-amber rounded-full"
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-sm font-medium text-text-primary mb-4 flex items-center gap-2">
                    <Upload className="w-4 h-4 text-diamond-gold" />
                    上传文档至知识库
                  </h3>
                  <div className="border-2 border-dashed border-surface-border hover:border-diamond-gold/40 rounded-xl p-10 text-center mb-4 transition-colors cursor-pointer">
                    <Upload className="w-8 h-8 text-text-secondary/40 mx-auto mb-3" />
                    <p className="text-sm text-text-secondary mb-1">拖拽文件到此处或点击选择</p>
                    <p className="text-xs text-text-secondary/60">支持 PDF · DOCX · TXT · MD · CSV</p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setShowUpload(false)}
                      className="flex-1 py-2.5 rounded-lg bg-surface-dark border border-surface-border text-text-secondary text-xs hover:text-text-primary transition-colors"
                    >
                      取消
                    </button>
                    <button
                      onClick={handleUpload}
                      className="flex-1 py-2.5 rounded-lg bg-diamond-gold text-surface-dark text-xs font-medium hover:bg-diamond-amber transition-colors"
                    >
                      模拟上传
                    </button>
                  </div>
                </>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
