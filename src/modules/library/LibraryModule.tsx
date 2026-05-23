import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search, BookOpen, FileText, Download, Eye, X,
  Calendar, User, Tag, FileArchive, GraduationCap,
  Cog, ClipboardCheck, Microscope, TrendingUp, FlaskConical,
} from 'lucide-react';
import { useAppContext } from '../../hooks/useAppContext';
import { createLibraryDocuments, categoryLabels } from '../../data/mockLibrary';
import type { LibraryDocument } from '../../data/types';
import { playClick } from '../../utils/sounds';

const categoryIcons: Record<string, typeof BookOpen> = {
  crystal_growth: GraduationCap,
  material_science: FlaskConical,
  precision_machining: Cog,
  quality_control: ClipboardCheck,
  equipment_design: Microscope,
  process_optimization: TrendingUp,
};

export default function LibraryModule() {
  const { addToast } = useAppContext();
  const [documents] = useState<LibraryDocument[]>(() => createLibraryDocuments());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [previewDoc, setPreviewDoc] = useState<LibraryDocument | null>(null);

  const filtered = useMemo(() => {
    let docs = documents;
    if (selectedCategory) {
      docs = docs.filter((d) => d.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      docs = docs.filter(
        (d) =>
          d.title.toLowerCase().includes(q) ||
          d.authors.some((a) => a.toLowerCase().includes(q)) ||
          d.keywords.some((k) => k.toLowerCase().includes(q)) ||
          d.abstract.toLowerCase().includes(q)
      );
    }
    return docs;
  }, [documents, selectedCategory, searchQuery]);

  const categories = useMemo(() => {
    const cats = new Map<string, number>();
    for (const d of documents) {
      cats.set(d.category, (cats.get(d.category) || 0) + 1);
    }
    return Array.from(cats.entries());
  }, [documents]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.15, ease: 'easeOut' }}
      className="p-6 flex gap-6 h-[calc(100vh-56px)]"
    >
      {/* 左侧：筛选 + 目录 */}
      <div className="w-[240px] shrink-0 space-y-4">
        {/* 搜索 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索文献..."
            className="w-full bg-surface-panel border border-surface-border rounded-xl py-2.5 pl-9 pr-3 text-xs text-text-primary placeholder-text-secondary focus:outline-none focus:border-diamond-gold/50 transition-colors"
          />
        </div>

        {/* 分类筛选 */}
        <div className="bg-surface-panel border border-surface-border rounded-xl p-4">
          <h3 className="text-xs font-medium text-text-secondary mb-3 uppercase tracking-wider">研究领域</h3>
          <div className="space-y-1">
            <button
              onClick={() => { setSelectedCategory(null); playClick(); }}
              className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors ${
                !selectedCategory
                  ? 'bg-diamond-gold/10 text-diamond-gold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-surface-dark'
              }`}
            >
              全部领域 ({documents.length})
            </button>
            {categories.map(([cat, count]) => {
              const Icon = categoryIcons[cat] || BookOpen;
              return (
                <button
                  key={cat}
                  onClick={() => { setSelectedCategory(cat); playClick(); }}
                  className={`w-full text-left flex items-center gap-2 px-3 py-2 rounded-lg text-xs transition-colors ${
                    selectedCategory === cat
                      ? 'bg-diamond-gold/10 text-diamond-gold'
                      : 'text-text-secondary hover:text-text-primary hover:bg-surface-dark'
                  }`}
                >
                  <Icon className="w-3 h-3" />
                  <span className="flex-1">{categoryLabels[cat as keyof typeof categoryLabels]}</span>
                  <span className="text-[10px] opacity-50">{count}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 右侧：文献列表 */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-medium text-text-primary flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-diamond-gold" />
            研发文献库
            {filtered.length !== documents.length && (
              <span className="text-xs text-text-secondary">· 筛选 {filtered.length}/{documents.length} 篇</span>
            )}
          </h2>
        </div>

        <div className="flex-1 overflow-y-auto space-y-3">
          <AnimatePresence>
            {filtered.map((doc, i) => (
              <motion.div
                key={doc.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.03 }}
                className="bg-surface-panel border border-surface-border hover:border-diamond-gold/20 rounded-xl p-5 group transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-diamond-ice/10 text-diamond-ice">
                        {categoryLabels[doc.category]}
                      </span>
                      {doc.journal && (
                        <span className="text-[10px] text-text-secondary">{doc.journal}</span>
                      )}
                      <span className="text-[10px] text-text-secondary">· {doc.pages}页</span>
                    </div>
                    <h4 className="text-sm font-medium text-text-primary mb-2 group-hover:text-diamond-gold transition-colors">
                      {doc.title}
                    </h4>
                    <p className="text-xs text-text-secondary leading-relaxed line-clamp-2 mb-3">{doc.abstract}</p>
                    <div className="flex items-center gap-4 text-[10px] text-text-secondary">
                      <span className="flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {doc.authors.join(', ')}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {doc.publishDate}
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="w-3 h-3" />
                        {doc.keywords.slice(0, 2).join(', ')}
                      </span>
                      {doc.doi && (
                        <span className="text-diamond-ice/60">{doc.doi}</span>
                      )}
                    </div>
                  </div>
                  <div className="flex flex-col items-center gap-2 shrink-0">
                    <div className={`p-3 rounded-xl border ${
                      doc.fileType === 'pdf' ? 'bg-status-red/5 border-status-red/20' :
                      doc.fileType === 'docx' ? 'bg-diamond-ice/5 border-diamond-ice/20' :
                      'bg-diamond-amber/5 border-diamond-amber/20'
                    }`}>
                      <FileText className={`w-6 h-6 ${
                        doc.fileType === 'pdf' ? 'text-status-red' :
                        doc.fileType === 'docx' ? 'text-diamond-ice' : 'text-diamond-amber'
                      }`} />
                    </div>
                    <span className="text-[10px] text-text-secondary uppercase">{doc.fileType}</span>
                    <button
                      onClick={() => { setPreviewDoc(doc); playClick(); }}
                      className="p-1.5 rounded-lg hover:bg-surface-border transition-colors text-text-secondary hover:text-diamond-gold"
                      title="预览"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => { addToast(`正在下载 ${doc.title.slice(0, 20)}...`, 'info'); playClick(); }}
                      className="p-1.5 rounded-lg hover:bg-surface-border transition-colors text-text-secondary hover:text-diamond-ice"
                      title="下载"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
          {filtered.length === 0 && (
            <div className="text-center py-16">
              <FileArchive className="w-12 h-12 text-text-secondary/20 mx-auto mb-3" />
              <p className="text-sm text-text-secondary">未找到匹配文献</p>
            </div>
          )}
        </div>
      </div>

      {/* 预览抽屉 */}
      <AnimatePresence>
        {previewDoc && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 z-40"
              onClick={() => setPreviewDoc(null)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-[560px] bg-surface-panel border-l border-surface-border z-50 overflow-y-auto"
            >
              <div className="p-8">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-diamond-ice/10 text-diamond-ice">
                    {categoryLabels[previewDoc.category]}
                  </span>
                  <button onClick={() => setPreviewDoc(null)} className="p-2 rounded-lg hover:bg-surface-border">
                    <X className="w-5 h-5 text-text-secondary" />
                  </button>
                </div>

                <h2 className="text-lg font-semibold text-text-primary mb-4 leading-relaxed">{previewDoc.title}</h2>

                <div className="flex items-center gap-3 mb-6 text-xs text-text-secondary">
                  <span className="flex items-center gap-1"><User className="w-3.5 h-3.5" />{previewDoc.authors.join(', ')}</span>
                  {previewDoc.journal && <span>| {previewDoc.journal}</span>}
                  <span>| {previewDoc.publishDate}</span>
                  {previewDoc.doi && <span className="text-diamond-ice/60">| DOI: {previewDoc.doi}</span>}
                </div>

                <div className="bg-surface-dark rounded-xl p-5 mb-6">
                  <h3 className="text-xs font-medium text-text-secondary mb-3 uppercase tracking-wider">摘要</h3>
                  <p className="text-sm text-text-primary leading-relaxed">{previewDoc.abstract}</p>
                </div>

                <div className="mb-6">
                  <h3 className="text-xs font-medium text-text-secondary mb-3 uppercase tracking-wider">关键词</h3>
                  <div className="flex flex-wrap gap-2">
                    {previewDoc.keywords.map((kw) => (
                      <span key={kw} className="text-xs px-3 py-1 rounded-full bg-surface-dark border border-surface-border text-text-secondary">
                        {kw}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-surface-dark rounded-xl p-4 text-center">
                    <div className="text-lg font-mono font-bold text-diamond-gold">{previewDoc.pages}</div>
                    <div className="text-[10px] text-text-secondary">页数</div>
                  </div>
                  <div className="bg-surface-dark rounded-xl p-4 text-center">
                    <div className="text-lg font-mono font-bold text-diamond-ice">{previewDoc.downloads}</div>
                    <div className="text-[10px] text-text-secondary">下载量</div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    onClick={() => { addToast(`正在下载 ${previewDoc.title.slice(0, 20)}...`, 'info'); playClick(); }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-diamond-gold text-surface-dark text-sm font-medium hover:bg-diamond-amber transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    下载全文
                  </button>
                  <button
                    onClick={() => { addToast('已加入阅读列表', 'info'); playClick(); }}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-surface-dark border border-surface-border text-text-secondary text-sm hover:text-diamond-gold hover:border-diamond-gold/30 transition-colors"
                  >
                    <BookOpen className="w-4 h-4" />
                    加入阅读列表
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
