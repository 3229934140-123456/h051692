import { useState, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Upload,
  Music2,
  Plus,
  Trash2,
  Check,
  Loader2,
  Hash,
  Link,
  Award,
  ChevronRight,
  X,
} from 'lucide-react';
import { useAppStore } from '@/store';
import { generateHash, generateCertificateNo, generateId, cn } from '@/utils';
import type { CreatorRole, Work } from '@/types';

const steps = [
  { id: 1, label: '上传音频' },
  { id: 2, label: '填写信息' },
  { id: 3, label: '设置分成' },
  { id: 4, label: '完成存证' },
];

const roleOptions: { value: CreatorRole; label: string }[] = [
  { value: 'composer', label: '作曲' },
  { value: 'lyricist', label: '作词' },
  { value: 'arranger', label: '编曲' },
  { value: 'producer', label: '制作人' },
  { value: 'singer', label: '演唱' },
  { value: 'other', label: '其他' },
];

const genreOptions = [
  '流行',
  '摇滚',
  '民谣',
  '电子',
  '古典',
  '爵士',
  '嘻哈',
  'R&B',
  '中国风',
  '其他',
];

interface CreatorForm {
  id: string;
  role: CreatorRole;
  name: string;
  splitRatio: number;
}

export default function WorksUploadPage() {
  const navigate = useNavigate();
  const addWork = useAppStore((state) => state.addWork);

  const [currentStep, setCurrentStep] = useState(1);
  const [file, setFile] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [title, setTitle] = useState('');
  const [album, setAlbum] = useState('');
  const [genre, setGenre] = useState('');
  const [releaseDate, setReleaseDate] = useState('');
  const [isrc, setIsrc] = useState('');

  const [creators, setCreators] = useState<CreatorForm[]>([
    { id: generateId(), role: 'composer', name: '', splitRatio: 100 },
  ]);

  const [isProcessing, setIsProcessing] = useState(false);
  const [processStage, setProcessStage] = useState(0);
  const [generatedWork, setGeneratedWork] = useState<Work | null>(null);

  const totalSplit = creators.reduce((sum, c) => sum + (c.splitRatio || 0), 0);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile) {
      handleFileSelect(droppedFile);
    }
  }, []);

  const handleFileSelect = (selectedFile: File) => {
    const validTypes = ['audio/mpeg', 'audio/wav', 'audio/flac', 'audio/x-flac', 'audio/mp3'];
    const validExtensions = ['.mp3', '.wav', '.flac'];
    const fileExt = selectedFile.name.toLowerCase().slice(selectedFile.name.lastIndexOf('.'));

    if (!validTypes.includes(selectedFile.type) && !validExtensions.includes(fileExt)) {
      alert('仅支持 MP3、WAV、FLAC 格式的音频文件');
      return;
    }

    setFile(selectedFile);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 10;
      });
    }, 100);
  };

  const addCreator = () => {
    setCreators([...creators, { id: generateId(), role: 'other', name: '', splitRatio: 0 }]);
  };

  const removeCreator = (id: string) => {
    if (creators.length <= 1) return;
    setCreators(creators.filter((c) => c.id !== id));
  };

  const updateCreator = (id: string, field: keyof CreatorForm, value: string | number) => {
    setCreators(
      creators.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return uploadProgress === 100 && file !== null;
      case 2:
        return title.trim() !== '' && genre !== '';
      case 3:
        return (
          totalSplit === 100 &&
          creators.every((c) => c.name.trim() !== '' && c.splitRatio > 0)
        );
      default:
        return true;
    }
  };

  const handleProcessChain = () => {
    setIsProcessing(true);
    setProcessStage(0);

    setTimeout(() => {
      setProcessStage(1);
    }, 800);

    setTimeout(() => {
      setProcessStage(2);
    }, 2000);

    setTimeout(() => {
      setProcessStage(3);

      const newWork: Work = {
        id: generateId(),
        title: title.trim(),
        coverUrl: `https://picsum.photos/seed/${encodeURIComponent(title)}/300/300`,
        audioUrl: URL.createObjectURL(file!),
        album: album.trim() || undefined,
        genre,
        releaseDate: releaseDate || new Date().toISOString().split('T')[0],
        isrc: isrc.trim() || undefined,
        duration: Math.floor(Math.random() * 180) + 120,
        status: 'pending',
        creators: creators.map((c) => ({
          id: generateId(),
          name: c.name.trim(),
          role: c.role,
          roleName: roleOptions.find((r) => r.value === c.role)?.label || c.role,
          splitRatio: c.splitRatio,
        })),
        copyrightHash: generateHash(title + Date.now()),
        certificateNo: generateCertificateNo(),
        registeredAt: new Date().toISOString(),
        totalPlays: 0,
        totalRevenue: 0,
      };

      setGeneratedWork(newWork);
      addWork(newWork);
    }, 3500);
  };

  const resetForm = () => {
    setCurrentStep(1);
    setFile(null);
    setUploadProgress(0);
    setTitle('');
    setAlbum('');
    setGenre('');
    setReleaseDate('');
    setIsrc('');
    setCreators([{ id: generateId(), role: 'composer', name: '', splitRatio: 100 }]);
    setIsProcessing(false);
    setProcessStage(0);
    setGeneratedWork(null);
  };

  return (
    <div className="space-y-6 animate-fade-in-up max-w-4xl mx-auto">
      <div>
        <h1 className="section-title">上传作品</h1>
        <p className="section-subtitle">上传您的音乐作品并完成区块链版权存证</p>
      </div>

      <div className="glass-card p-6">
        <div className="flex items-center justify-between">
          {steps.map((step, index) => (
            <div key={step.id} className="flex items-center flex-1">
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    'w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300',
                    step.id < currentStep
                      ? 'bg-accent-success text-white'
                      : step.id === currentStep
                      ? 'bg-gradient-primary text-white shadow-glow-primary'
                      : 'bg-background-secondary text-foreground-muted border border-border'
                  )}
                >
                  {step.id < currentStep ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.id
                  )}
                </div>
                <span
                  className={cn(
                    'text-sm font-medium hidden sm:block',
                    step.id <= currentStep ? 'text-foreground' : 'text-foreground-muted'
                  )}
                >
                  {step.label}
                </span>
              </div>
              {index < steps.length - 1 && (
                <div
                  className={cn(
                    'flex-1 h-0.5 mx-4 transition-all duration-300',
                    step.id < currentStep ? 'bg-accent-success' : 'bg-border'
                  )}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {currentStep === 1 && (
        <div className="glass-card p-8">
          <h2 className="font-display text-xl font-semibold mb-2">上传音频文件</h2>
          <p className="text-foreground-muted text-sm mb-6">支持 MP3、WAV、FLAC 格式，单个文件不超过 100MB</p>

          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            className={cn(
              'relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer transition-all duration-300',
              isDragging
                ? 'border-primary bg-primary/10'
                : file
                ? 'border-accent-success bg-accent-success/5'
                : 'border-border hover:border-primary/50 hover:bg-background-secondary/50'
            )}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.wav,.flac,audio/*"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
              className="hidden"
            />
            <div className="flex flex-col items-center">
              {file ? (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-accent-success/15 text-accent-success flex items-center justify-center mb-4">
                    <Music2 className="w-8 h-8" />
                  </div>
                  <p className="font-medium">{file.name}</p>
                  <p className="text-sm text-foreground-muted mt-1">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>
                  {uploadProgress < 100 ? (
                    <div className="w-full max-w-md mt-6">
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-foreground-muted">上传中...</span>
                        <span className="text-primary font-medium">{uploadProgress}%</span>
                      </div>
                      <div className="h-2 bg-background-secondary rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-primary transition-all duration-200"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  ) : (
                    <span className="badge badge-success mt-4">
                      <Check className="w-3 h-3" />
                      上传完成
                    </span>
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setFile(null);
                      setUploadProgress(0);
                    }}
                    className="absolute top-4 right-4 w-8 h-8 rounded-lg bg-background-secondary border border-border flex items-center justify-center text-foreground-muted hover:text-foreground hover:border-primary/40 transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-primary/15 text-primary flex items-center justify-center mb-4">
                    <Upload className="w-8 h-8" />
                  </div>
                  <p className="font-medium">拖拽文件到此处，或点击选择</p>
                  <p className="text-sm text-foreground-muted mt-2">
                    支持 MP3 / WAV / FLAC 格式
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {currentStep === 2 && (
        <div className="glass-card p-8">
          <h2 className="font-display text-xl font-semibold mb-2">填写作品信息</h2>
          <p className="text-foreground-muted text-sm mb-6">请准确填写作品元数据，用于版权存证</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="label-base">
                歌曲名称 <span className="text-accent-danger">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="请输入歌曲名称"
                className="input-base"
              />
            </div>

            <div>
              <label className="label-base">所属专辑</label>
              <input
                type="text"
                value={album}
                onChange={(e) => setAlbum(e.target.value)}
                placeholder="请输入专辑名称（选填）"
                className="input-base"
              />
            </div>

            <div>
              <label className="label-base">
                音乐风格 <span className="text-accent-danger">*</span>
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="input-base cursor-pointer"
              >
                <option value="">请选择风格</option>
                {genreOptions.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="label-base">发行日期</label>
              <input
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                className="input-base"
              />
            </div>

            <div>
              <label className="label-base">ISRC 编码</label>
              <input
                type="text"
                value={isrc}
                onChange={(e) => setIsrc(e.target.value)}
                placeholder="例如：CN-A23-23-00001（选填）"
                className="input-base"
              />
            </div>
          </div>
        </div>
      )}

      {currentStep === 3 && (
        <div className="glass-card p-8">
          <div className="flex items-start justify-between mb-6">
            <div>
              <h2 className="font-display text-xl font-semibold mb-2">创作者分成设置</h2>
              <p className="text-foreground-muted text-sm">
                设置各创作者的分成比例，总和必须等于 100%
              </p>
            </div>
            <div
              className={cn(
                'px-4 py-2 rounded-xl font-bold text-lg',
                totalSplit === 100
                  ? 'bg-accent-success/15 text-accent-success'
                  : 'bg-accent-danger/15 text-accent-danger'
              )}
            >
              总计 {totalSplit}%
            </div>
          </div>

          <div className="space-y-4">
            {creators.map((creator, index) => (
              <div
                key={creator.id}
                className="flex flex-wrap items-end gap-4 p-4 rounded-xl bg-background-secondary border border-border"
              >
                <div className="flex-1 min-w-[140px]">
                  <label className="label-base">角色</label>
                  <select
                    value={creator.role}
                    onChange={(e) => updateCreator(creator.id, 'role', e.target.value as CreatorRole)}
                    className="input-base cursor-pointer"
                  >
                    {roleOptions.map((r) => (
                      <option key={r.value} value={r.value}>
                        {r.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex-1 min-w-[180px]">
                  <label className="label-base">创作者姓名</label>
                  <input
                    type="text"
                    value={creator.name}
                    onChange={(e) => updateCreator(creator.id, 'name', e.target.value)}
                    placeholder="请输入姓名"
                    className="input-base"
                  />
                </div>

                <div className="w-32">
                  <label className="label-base">分成比例</label>
                  <div className="relative">
                    <input
                      type="number"
                      min={0}
                      max={100}
                      value={creator.splitRatio}
                      onChange={(e) =>
                        updateCreator(creator.id, 'splitRatio', Number(e.target.value) || 0)
                      }
                      className="input-base pr-8"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground-muted">
                      %
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => removeCreator(creator.id)}
                  disabled={creators.length <= 1}
                  className={cn(
                    'w-11 h-11 rounded-xl flex items-center justify-center transition-all',
                    creators.length <= 1
                      ? 'bg-background-secondary border border-border text-foreground-subtle cursor-not-allowed'
                      : 'bg-accent-danger/10 border border-accent-danger/30 text-accent-danger hover:bg-accent-danger/20'
                  )}
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                {index === 0 && <div className="hidden" />}
              </div>
            ))}
          </div>

          <button
            onClick={addCreator}
            className="mt-4 flex items-center gap-2 px-4 py-2.5 rounded-xl bg-background-secondary border border-dashed border-border text-foreground-muted hover:text-primary hover:border-primary/40 transition-all"
          >
            <Plus className="w-4 h-4" />
            添加创作者
          </button>

          {totalSplit !== 100 && (
            <p className="text-sm text-accent-danger mt-4">
              分成比例总和必须等于 100%，当前为 {totalSplit}%
            </p>
          )}
        </div>
      )}

      {currentStep === 4 && (
        <div className="glass-card p-8">
          {!isProcessing && !generatedWork && (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-gold flex items-center justify-center shadow-glow-gold">
                <Award className="w-10 h-10 text-background" />
              </div>
              <h2 className="font-display text-2xl font-bold mb-3">准备完成存证</h2>
              <p className="text-foreground-muted mb-8 max-w-md mx-auto">
                点击下方按钮，将作品信息上链存证，生成唯一的区块链版权证书
              </p>
              <button onClick={handleProcessChain} className="btn-gold text-lg px-8 py-4">
                <Award className="w-5 h-5" />
                存证上链并生成证书
              </button>
            </div>
          )}

          {isProcessing && !generatedWork && (
            <div className="py-8">
              <div className="max-w-md mx-auto space-y-6">
                {[
                  { icon: <Hash className="w-5 h-5" />, label: '生成版权哈希' },
                  { icon: <Link className="w-5 h-5" />, label: '区块链上链确认' },
                  { icon: <Award className="w-5 h-5" />, label: '生成版权证书' },
                ].map((stage, index) => {
                  const isActive = processStage === index + 1;
                  const isCompleted = processStage > index + 1;

                  return (
                    <div key={index} className="flex items-center gap-4">
                      <div
                        className={cn(
                          'w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300',
                          isCompleted
                            ? 'bg-accent-success text-white'
                            : isActive
                            ? 'bg-gradient-primary text-white shadow-glow-primary animate-pulse'
                            : 'bg-background-secondary text-foreground-muted border border-border'
                        )}
                      >
                        {isCompleted ? (
                          <Check className="w-5 h-5" />
                        ) : isActive ? (
                          <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                          stage.icon
                        )}
                      </div>
                      <div>
                        <p
                          className={cn(
                            'font-medium',
                            isActive || isCompleted ? 'text-foreground' : 'text-foreground-muted'
                          )}
                        >
                          {stage.label}
                        </p>
                        <p className="text-sm text-foreground-muted">
                          {isCompleted
                            ? '已完成'
                            : isActive
                            ? '处理中...'
                            : '等待处理'}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {generatedWork && (
            <div className="text-center py-8">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-accent-success flex items-center justify-center">
                <Check className="w-10 h-10 text-white" />
              </div>
              <h2 className="font-display text-2xl font-bold mb-2">存证成功！</h2>
              <p className="text-foreground-muted mb-6">
                作品《{generatedWork.title}》已成功上链存证
              </p>

              <div className="max-w-md mx-auto p-6 rounded-2xl bg-background-secondary border border-border text-left space-y-4 mb-8">
                <div>
                  <p className="text-sm text-foreground-muted">证书编号</p>
                  <p className="font-mono font-medium text-primary">{generatedWork.certificateNo}</p>
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">版权哈希</p>
                  <p className="font-mono text-xs text-foreground break-all">
                    {generatedWork.copyrightHash}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-foreground-muted">登记时间</p>
                  <p className="font-medium">{new Date(generatedWork.registeredAt).toLocaleString('zh-CN')}</p>
                </div>
              </div>

              <div className="flex items-center justify-center gap-4">
                <button onClick={resetForm} className="btn-secondary">
                  继续上传
                </button>
                <button
                  onClick={() => navigate('/works/list')}
                  className="btn-primary"
                >
                  查看作品列表
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {currentStep < 4 && (
        <div className="flex items-center justify-between">
          <button
            onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
            disabled={currentStep === 1}
            className={cn(
              'btn-secondary',
              currentStep === 1 && 'opacity-50 cursor-not-allowed'
            )}
          >
            上一步
          </button>
          <button
            onClick={() => setCurrentStep(Math.min(4, currentStep + 1))}
            disabled={!canProceed()}
            className={cn(
              'btn-primary',
              !canProceed() && 'opacity-50 cursor-not-allowed'
            )}
          >
            下一步
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}
    </div>
  );
}
