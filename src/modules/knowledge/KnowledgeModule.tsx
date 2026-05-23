import { useState, useMemo, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Upload, RefreshCw, Sparkles, X, FileText, Zap, Database, Loader2, Link2, BookOpen, ArrowRight } from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { createKBDocuments, searchDocumentsWithScores, type KBDocumentExt, clusterLabels, type ScoredDoc } from '../../data/mockKnowledgeBase';
import VectorSpace from './VectorSpace';
import { playSearchResult, playUploadSuccess, playClick } from '../../utils/sounds';

function euclideanDist(a: [number, number], b: [number, number]): number {
  return Math.sqrt((a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2);
}

export default function KnowledgeModule() {
  const { addToast } = useAppContext();
  const [documents] = useState<KBDocumentExt[]>(() => createKBDocuments());
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<ScoredDoc[]>([]);
  const [selectedDoc, setSelectedDoc] = useState<KBDocumentExt | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [syncStatus, setSyncStatus] = useState<'synced' | 'syncing'>('synced');
  const [frame, setFrame] = useState(0);

  // Animation frame loop
  useEffect(() => {
    let id: number;
    let count = 0;
    function loop() {
      count++;
      setFrame(count);
      id = requestAnimationFrame(loop);
    }
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, []);

  // Compute nearby docs within vector distance threshold
  const nearbyDocs = useMemo(() => {
    if (!selectedDoc) return [];
    const threshold = 0.12;
    return documents
      .filter((d) => d.id !== selectedDoc.id && euclideanDist(selectedDoc.vector, d.vector) < threshold)
      .slice(0, 6);
  }, [selectedDoc, documents]);

  const results = useMemo(
    () => (searchQuery.trim() ? searchResults : documents.slice(0, 8).map((doc) => ({ doc, score: 0 }))),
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
        const found = searchDocumentsWithScores(query, documents, 8);
        setSearchResults(found);
        setIsSearching(false);
        if (found.length > 0) playSearchResult();
      }, 100 + Math.random() * 120);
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
      {/* 左侧 */}
      <div className="flex-1 flex flex-col gap-4 min-h-0">
        {/* 搜索栏 */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => handleSearch(e.target.value)}
              placeholder="语义检索 — 输入关键词（如：金刚石、精度、CVD）"
              className="w-full bg-surface-panel border border-surface-border rounded-xl py-2.5 pl-10 pr-4 text-sm text-text-primary placeholder-text-secondary focus:outline-none focus:border-diamond-gold/50 transition-colors"
            />
            {isSearching && (
              <Loader2 className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-diamond-gold animate-spin" />
            )}
          </div>
          <button
            onClick={() => { setShowUpload(true); playClick(); }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-diamond-gold/10 border border-diamond-gold/30 text-diamond-gold text-sm hover:bg-diamond-gold/20 transition-colors shrink-0"
          >
            <Upload className="w-4 h-4" />
            上传
          </button>
          <button
            onClick={handleSync}
            disabled={syncStatus === 'syncing'}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-panel border border-surface-border text-text-secondary text-sm hover:text-diamond-gold hover:border-diamond-gold/30 transition-colors shrink-0 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${syncStatus === 'syncing' ? 'animate-spin' : ''}`} />
            同步AI
          </button>
        </div>

        {/* 向量空间 */}
        <div className="bg-surface-panel border border-surface-border rounded-xl p-4 shrink-0">
          <VectorSpace
            documents={documents}
            searchQuery={searchQuery}
            searchResults={searchResults.map((r) => r.doc)}
            selectedDoc={selectedDoc}
            nearbyDocs={nearbyDocs}
            onSelectDoc={setSelectedDoc}
            frame={frame}
          />
        </div>

        {/* 文档列表 */}
        <div className="flex-1 overflow-y-auto min-h-0">
          <h3 className="text-xs font-medium text-text-secondary mb-2 flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-diamond-gold" />
            {searchQuery ? `检索结果 (${searchResults.length})` : `全部文档 (${documents.length})`}
          </h3>
          <div className="space-y-1.5">
            <AnimatePresence>
              {results.map(({ doc, score }, i) => {
                const isSelected = selectedDoc?.id === doc.id;
                const isNearby = nearbyDocs.some((n) => n.id === doc.id);
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.03 }}
                    onClick={() => { setSelectedDoc(isSelected ? null : doc); playClick(); }}
                    className={`p-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                      isSelected
                        ? 'border-diamond-gold/60 bg-diamond-gold/8 shadow-[0_0_8px_rgba(212,175,55,0.15)]'
                        : isNearby
                          ? 'border-diamond-ice/30 bg-diamond-ice/5'
                          : 'border-surface-border bg-surface-panel hover:border-diamond-gold/20 hover:bg-diamond-gold/3'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-medium text-text-primary truncate">{doc.title}</h4>
                        <div className="flex items-center gap-2 mt-1 text-[10px] text-text-secondary">
                          <span>{doc.author}</span>
                          <span>·</span>
                          <span>{doc.category}</span>
                          <span>·</span>
                          <span>{doc.updatedAt}</span>
                          {searchQuery && score > 0 && (
                            <span className="text-diamond-gold font-medium">
                              {(score * 100).toFixed(0)}% 匹配
                            </span>
                          )}
                        </div>
                      </div>
                      {isSelected && (
                        <span className="text-[10px] text-diamond-gold px-1.5 py-0.5 rounded bg-diamond-gold/10 shrink-0">
                          已选
                        </span>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
            {results.length === 0 && searchQuery && (
              <div className="text-center py-8">
                <Zap className="w-8 h-8 text-text-secondary/20 mx-auto mb-2" />
                <p className="text-xs text-text-secondary">未找到匹配文档</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 右侧：详情面板 */}
      <div className="w-[340px] shrink-0 overflow-y-auto">
        <AnimatePresence mode="wait">
          {selectedDoc ? (
            <motion.div
              key={selectedDoc.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.15 }}
              className="bg-surface-panel border border-diamond-gold/20 rounded-xl p-5 sticky top-0 border-glow-gold"
            >
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-medium text-diamond-gold flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5" />
                  文档详情
                </h3>
                <button onClick={() => setSelectedDoc(null)} className="p-1 rounded hover:bg-surface-border">
                  <X className="w-3 h-3 text-text-secondary" />
                </button>
              </div>

              <h4 className="text-sm font-semibold text-text-primary mb-3 leading-snug">{selectedDoc.title}</h4>

              {/* Meta */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {[
                  ['分类', selectedDoc.category],
                  ['知识簇', clusterLabels[selectedDoc.cluster] || selectedDoc.cluster],
                  ['作者', selectedDoc.author],
                  ['大小', selectedDoc.fileSize],
                ].map(([label, value]) => (
                  <div key={label} className="bg-surface-dark rounded-lg p-2">
                    <div className="text-[9px] text-text-secondary">{label}</div>
                    <div className="text-[11px] text-text-primary font-medium mt-0.5">{value}</div>
                  </div>
                ))}
              </div>

              {/* Content preview */}
              <div className="bg-surface-dark rounded-lg p-3 mb-4">
                <p className="text-[11px] text-text-secondary leading-relaxed line-clamp-4">{selectedDoc.content}</p>
              </div>

              {/* Nearby / related docs */}
              {nearbyDocs.length > 0 && (
                <div className="mb-4">
                  <div className="flex items-center gap-1.5 mb-2">
                    <Link2 className="w-3 h-3 text-diamond-ice" />
                    <span className="text-[10px] text-diamond-ice font-medium">
                      向量空间关联文档 ({nearbyDocs.length})
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {nearbyDocs.slice(0, 4).map((nd) => (
                      <button
                        key={nd.id}
                        onClick={() => setSelectedDoc(nd)}
                        className="w-full flex items-center gap-2 p-2 rounded-lg bg-surface-dark hover:bg-diamond-gold/5 border border-transparent hover:border-diamond-gold/20 transition-all text-left group"
                      >
                        <ArrowRight className="w-3 h-3 text-text-secondary/40 group-hover:text-diamond-gold shrink-0" />
                        <div className="min-w-0">
                          <div className="text-[11px] text-text-secondary group-hover:text-text-primary truncate">{nd.title}</div>
                          <div className="text-[9px] text-text-secondary/60">{nd.category}</div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* References */}
              <div className="mb-4">
                <div className="flex items-center gap-1.5 mb-2">
                  <BookOpen className="w-3 h-3 text-diamond-gold" />
                  <span className="text-[10px] text-text-secondary font-medium">参考文献来源</span>
                </div>
                <div className="space-y-1">
                  {[
                    `${selectedDoc.author} et al. (2026). ${selectedDoc.title.slice(0, 20)}... 钻石精工内部技术档案.`,
                    `企业知识库 · ${selectedDoc.category} · 文档编号: ${selectedDoc.id.toUpperCase()}`,
                    `向量索引: 簇-${selectedDoc.cluster} · 相似文档: ${nearbyDocs.length} 篇`,
                  ].map((ref, i) => (
                    <p key={i} className="text-[10px] text-text-secondary/70 leading-relaxed pl-3 border-l border-surface-border">
                      {ref}
                    </p>
                  ))}
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleSync}
                  className="flex-1 py-2 rounded-lg bg-diamond-gold/10 border border-diamond-gold/30 text-diamond-gold text-[11px] hover:bg-diamond-gold/20 transition-colors"
                >
                  同步至 AI 助手
                </button>
                <button
                  onClick={() => { addToast('预览加载中...', 'info'); }}
                  className="flex-1 py-2 rounded-lg bg-surface-dark border border-surface-border text-text-secondary text-[11px] hover:text-text-primary transition-colors"
                >
                  预览全文
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="bg-surface-panel border border-surface-border rounded-xl p-8 text-center"
            >
              <Database className="w-10 h-10 text-text-secondary/15 mx-auto mb-3" />
              <p className="text-xs text-text-secondary mb-1">点击向量空间节点</p>
              <p className="text-[10px] text-text-secondary/60">查看文档详情与向量关联</p>
              <div className="mt-4 pt-4 border-t border-surface-border text-left">
                <p className="text-[10px] text-text-secondary/60 mb-2">试试搜索：</p>
                <div className="flex flex-wrap gap-1.5">
                  {['金刚石', 'CVD', '精度', '研磨', '晶体'].map((kw) => (
                    <button
                      key={kw}
                      onClick={() => handleSearch(kw)}
                      className="text-[10px] px-2 py-1 rounded-full bg-surface-dark border border-surface-border text-text-secondary hover:text-diamond-gold hover:border-diamond-gold/30 transition-colors"
                    >
                      {kw}
                    </button>
                  ))}
                </div>
              </div>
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
