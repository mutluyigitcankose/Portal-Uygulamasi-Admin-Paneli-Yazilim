import React, { useState, useMemo } from 'react';
import { 
  // Navigasyon & Layout
  Users, Server, Calendar, AlertTriangle, BookOpen, 
  MessageSquare, Search, Filter, Activity, Home, Menu,
  // Aksiyon & Durum
  Clock, Gift, Shield, CheckCircle2, XCircle, MoreVertical,
  // İçerik Tipleri
  Video, FileText, ThumbsUp, MessageCircle, Hash, ChevronRight,
  ExternalLink, Mail, Phone
} from 'lucide-react';

// --- TİP TANIMLAMALARI ---
type TabType = 'dashboard' | 'projects' | 'team' | 'calendar' | 'wiki' | 'forum';
type ProjectStatus = 'Active' | 'Maintenance' | 'Development';
type EmployeeStatus = 'Online' | 'Busy' | 'OnLeave' | 'Offline';

// --- VERİ MİMARİSİ (MOCK DATA) ---

// 1. Proje Verileri
const PROJECTS = [
  { id: 1, name: "EBYS Dönüşüm", businessUnit: "İdari İşler", techStack: [".NET Core", "React"], totalDemands: 142, status: "Development", pm: "Ahmet Y." },
  { id: 2, name: "CİMER Entegrasyon", businessUnit: "Halkla İlişkiler", techStack: ["Python", "Django"], totalDemands: 45, status: "Active", pm: "Elif K." },
  { id: 3, name: "Personel Portal", businessUnit: "İnsan Kaynakları", techStack: ["Next.js", "Node"], totalDemands: 89, status: "Maintenance", pm: "Murat S." },
  { id: 4, name: "Siber İstihbarat", businessUnit: "Güvenlik Daire", techStack: ["Go", "Elastic"], totalDemands: 12, status: "Active", pm: "Canan D." },
];

// 2. Blok İşler
const BLOCKED_TASKS = [
  { id: 1, project: "EBYS Dönüşüm", issue: "LDAP Entegrasyon Hatası", blocker: "Ağ Ekibi (Firewall)", date: "2023-10-24" },
  { id: 2, project: "Personel Portal", issue: "SGK API Yetkisi", blocker: "Dış Kurum Onayı", date: "2023-10-25" },
];

// 3. Personel Verileri (Ekip)
const TEAM_MEMBERS = [
  { id: 1, name: "Zeynep Demir", role: "Kıdemli İş Analisti", status: "Online", avatar: "ZD", department: "Analiz Ekibi" },
  { id: 2, name: "Mustafa Çelik", role: "DevOps Engineer", status: "Busy", avatar: "MÇ", department: "Altyapı" },
  { id: 3, name: "Ayşe Yılmaz", role: "Frontend Developer", status: "OnLeave", avatar: "AY", department: "Yazılım Geliştirme" },
  { id: 4, name: "Burak Kaya", role: "Backend Developer", status: "Online", avatar: "BK", department: "Yazılım Geliştirme" },
  { id: 5, name: "Selin Öztürk", role: "UI/UX Designer", status: "Offline", avatar: "SÖ", department: "Tasarım" },
];

// 4. Takvim Verileri
const EVENTS = [
  { id: 1, title: "Sprint Review: EBYS v2", type: "Meeting", time: "10:00 - 11:30", date: "Bugün", attendees: 12 },
  { id: 2, title: "React Performance Pattern Eğitimi", type: "Training", time: "14:00 - 16:00", date: "Bugün", attendees: 45 },
  { id: 3, title: "Haftalık Güvenlik Taraması", type: "System", time: "23:00", date: "Yarın", attendees: 0 },
];

// 5. Wiki Makaleleri
const WIKI_ARTICLES = [
  { id: 1, title: "Next.js 14 Geçiş Rehberi", category: "Frontend", author: "Ayşe Y.", readTime: "5 dk", views: 342 },
  { id: 2, title: "Git Flow ve Branch Stratejimiz", category: "DevOps", author: "Mustafa Ç.", readTime: "8 dk", views: 1205 },
  { id: 3, title: "VPN Bağlantı Sorunları Giderme", category: "Support", author: "IT Helpdesk", readTime: "3 dk", views: 89 },
];

// 6. Forum Konuları
const FORUM_TOPICS = [
  { id: 1, title: "Docker container'lar production'da neden restart oluyor?", author: "Junior Dev", replies: 14, views: 230, tags: ["Docker", "Ops"] },
  { id: 2, title: "React Context vs Redux Toolkit - Hangisini seçmeliyiz?", author: "Frontend Lead", replies: 45, views: 1200, tags: ["React", "Architecture"] },
  { id: 3, title: "PostgreSQL index optimizasyonu hakkında ipuçları", author: "DB Admin", replies: 8, views: 150, tags: ["Database", "SQL"] },
];

// --- YARDIMCI BİLEŞENLER ---

const StatusDot = ({ status }: { status: string }) => {
  const colors: Record<string, string> = {
    Online: "bg-green-500",
    Busy: "bg-red-500",
    OnLeave: "bg-amber-500",
    Offline: "bg-slate-300",
  };
  return <span className={`w-2.5 h-2.5 rounded-full ring-2 ring-white ${colors[status] || "bg-slate-300"}`} />;
};

const Card = ({ children, className = "" }: { children: React.ReactNode, className?: string }) => (
  <div className={`bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden ${className}`}>
    {children}
  </div>
);

// --- ANA UYGULAMA ---

export default function DepartmentPortal() {
  const [activeTab, setActiveTab] = useState<TabType>('dashboard');
  const [searchTerm, setSearchTerm] = useState("");

  // -- 1. DASHBOARD MODÜLÜ --
  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-in fade-in duration-500">
      <div className="md:col-span-2 space-y-6">
        {/* KPI Kartları */}
        <div className="grid grid-cols-3 gap-4">
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-100 rounded-lg text-indigo-600"><Server size={20} /></div>
              <span className="text-slate-500 text-sm font-medium">Aktif Proje</span>
            </div>
            <div className="text-2xl font-bold text-slate-800">{PROJECTS.length}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-rose-100 rounded-lg text-rose-600"><AlertTriangle size={20} /></div>
              <span className="text-slate-500 text-sm font-medium">Kritik Blokaj</span>
            </div>
            <div className="text-2xl font-bold text-slate-800">{BLOCKED_TASKS.length}</div>
          </Card>
          <Card className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600"><Activity size={20} /></div>
              <span className="text-slate-500 text-sm font-medium">Toplam Talep</span>
            </div>
            <div className="text-2xl font-bold text-slate-800">
              {PROJECTS.reduce((acc, curr) => acc + curr.totalDemands, 0)}
            </div>
          </Card>
        </div>

        {/* Blok İşler Listesi */}
        <Card>
          <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
            <h3 className="font-semibold text-slate-800 flex items-center gap-2">
              <AlertTriangle size={18} className="text-rose-500" />
              Acil Müdahale Gerekenler
            </h3>
          </div>
          <div className="divide-y divide-slate-100">
            {BLOCKED_TASKS.map(task => (
              <div key={task.id} className="p-4 hover:bg-slate-50 transition-colors flex items-start justify-between">
                <div>
                  <h4 className="text-sm font-semibold text-slate-800">{task.project}</h4>
                  <p className="text-sm text-slate-600 mt-1">{task.issue}</p>
                  <span className="text-xs bg-rose-50 text-rose-700 px-2 py-0.5 rounded border border-rose-100 mt-2 inline-block">
                    Beklenen: {task.blocker}
                  </span>
                </div>
                <span className="text-xs text-slate-400 font-mono">{task.date}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Sağ Panel */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10"><Shield size={100} /></div>
          <h3 className="text-slate-300 text-xs font-medium uppercase tracking-wider mb-4">Nöbetçi Analist</h3>
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-full bg-indigo-500 flex items-center justify-center text-lg font-bold border-2 border-slate-700">ZD</div>
            <div>
              <div className="font-bold text-lg">Zeynep Demir</div>
              <div className="text-slate-400 text-sm">Dahili: 1024</div>
            </div>
          </div>
        </div>
        
        <Card className="p-5">
           <h3 className="font-semibold text-slate-800 mb-4 flex items-center gap-2"><Clock size={18} className="text-indigo-500"/> Yaklaşan Etkinlikler</h3>
           <div className="space-y-4">
              {EVENTS.slice(0,2).map(ev => (
                  <div key={ev.id} className="flex gap-3 items-start pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                      <div className="text-center min-w-[50px] bg-slate-100 rounded p-1">
                          <span className="block text-xs text-slate-500">{ev.date}</span>
                          <span className="block font-bold text-slate-700">{ev.time.split(':')[0]}</span>
                      </div>
                      <div>
                          <p className="text-sm font-medium text-slate-800 leading-tight">{ev.title}</p>
                          <p className="text-xs text-slate-500 mt-1">{ev.type}</p>
                      </div>
                  </div>
              ))}
           </div>
        </Card>
      </div>
    </div>
  );

  // -- 2. PROJELER MODÜLÜ --
  const renderProjectInventory = () => (
    <Card className="flex flex-col min-h-[600px] animate-in slide-in-from-bottom-4 duration-500">
      <div className="p-4 border-b border-slate-100 flex gap-4 bg-slate-50">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
                type="text" 
                placeholder="Proje envanterinde ara..." 
                className="w-full pl-10 pr-4 py-2 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-slate-400 text-sm"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <button className="flex items-center gap-2 px-3 py-2 bg-white border border-slate-300 rounded-lg text-sm hover:bg-slate-50"><Filter size={16} /> Filtrele</button>
      </div>
      <div className="grid grid-cols-12 gap-4 px-6 py-3 bg-slate-100 border-b border-slate-200 text-xs font-semibold text-slate-500 uppercase">
        <div className="col-span-5">Proje Adı</div>
        <div className="col-span-3">Birim</div>
        <div className="col-span-2 text-center">Durum</div>
        <div className="col-span-2 text-right">Talep</div>
      </div>
      <div className="divide-y divide-slate-100 overflow-y-auto flex-1">
        {PROJECTS.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(project => (
            <div key={project.id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-50 transition-colors">
                <div className="col-span-5 flex items-center gap-3">
                    <div className="w-8 h-8 rounded bg-slate-800 text-white flex items-center justify-center font-bold text-xs">{project.name.substring(0,2)}</div>
                    <div>
                        <h4 className="font-semibold text-slate-800 text-sm">{project.name}</h4>
                        <div className="flex gap-1 mt-1">{project.techStack.map(t => <span key={t} className="text-[10px] bg-slate-200 px-1 rounded">{t}</span>)}</div>
                    </div>
                </div>
                <div className="col-span-3 text-sm text-slate-600">{project.businessUnit}</div>
                <div className="col-span-2 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${project.status === 'Active' ? 'bg-green-100 text-green-700 border-green-200' : 'bg-amber-100 text-amber-700 border-amber-200'}`}>{project.status}</span>
                </div>
                <div className="col-span-2 text-right text-sm font-mono">{project.totalDemands}</div>
            </div>
        ))}
      </div>
    </Card>
  );

  // -- 3. EKİP & HR MODÜLÜ (YENİ) --
  const renderTeam = () => (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex justify-between items-center">
         <div>
            <h3 className="text-lg font-bold text-slate-800">Personel Durumu</h3>
            <p className="text-slate-500 text-sm">Anlık ofis mevcudiyeti ve iletişim bilgileri.</p>
         </div>
         <div className="flex gap-2">
            <span className="flex items-center gap-1 text-xs text-slate-600"><span className="w-2 h-2 bg-green-500 rounded-full"></span> Online</span>
            <span className="flex items-center gap-1 text-xs text-slate-600"><span className="w-2 h-2 bg-red-500 rounded-full"></span> Meşgul</span>
            <span className="flex items-center gap-1 text-xs text-slate-600"><span className="w-2 h-2 bg-amber-500 rounded-full"></span> İzinli</span>
         </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEAM_MEMBERS.map(member => (
          <Card key={member.id} className="p-4 flex items-center gap-4 hover:shadow-md transition-shadow group cursor-pointer">
             <div className="relative">
                <div className="w-12 h-12 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center font-bold text-lg border-2 border-white shadow-sm">
                    {member.avatar}
                </div>
                <div className="absolute bottom-0 right-0"><StatusDot status={member.status}/></div>
             </div>
             <div className="flex-1">
                <h4 className="font-semibold text-slate-800">{member.name}</h4>
                <p className="text-xs text-slate-500">{member.role}</p>
                <p className="text-[10px] text-indigo-600 font-medium mt-1">{member.department}</p>
             </div>
             <div className="opacity-0 group-hover:opacity-100 transition-opacity flex gap-2">
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-500"><Mail size={16}/></button>
                <button className="p-1.5 hover:bg-slate-100 rounded text-slate-500"><Phone size={16}/></button>
             </div>
          </Card>
        ))}
      </div>
    </div>
  );

  // -- 4. TAKVİM & EĞİTİM MODÜLÜ (YENİ) --
  const renderCalendar = () => (
    <div className="animate-in fade-in duration-500">
        <div className="flex justify-between items-end mb-6">
             <h3 className="text-lg font-bold text-slate-800">Takvim & Organizasyon</h3>
             <button className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
                 <Calendar size={16}/> Etkinlik Oluştur
             </button>
        </div>
        <div className="space-y-4">
            {EVENTS.map(event => (
                <Card key={event.id} className="p-0 flex flex-col md:flex-row overflow-hidden group">
                    <div className="bg-indigo-50 p-6 flex flex-col items-center justify-center min-w-[120px] border-r border-indigo-100">
                        <span className="text-indigo-600 font-bold text-xl">{event.time.split(' ')[0]}</span>
                        <span className="text-indigo-400 text-sm font-medium">{event.date}</span>
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-center">
                        <div className="flex items-center gap-2 mb-2">
                            <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold tracking-wide ${event.type === 'Meeting' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                                {event.type}
                            </span>
                        </div>
                        <h4 className="text-lg font-bold text-slate-800 mb-1">{event.title}</h4>
                        <p className="text-sm text-slate-500 flex items-center gap-2">
                            <Users size={14}/> {event.attendees} Katılımcı
                            <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
                            Online Toplantı
                        </p>
                    </div>
                    <div className="p-6 flex items-center justify-center border-l border-slate-100 bg-slate-50 opacity-50 group-hover:opacity-100 transition-opacity">
                        <button className="px-4 py-2 bg-white border border-slate-300 rounded text-sm font-medium text-slate-700 hover:bg-white hover:border-indigo-500 hover:text-indigo-600 transition-colors shadow-sm">
                            Detaylar
                        </button>
                    </div>
                </Card>
            ))}
        </div>
    </div>
  );

  // -- 5. WIKI & DOCS MODÜLÜ (YENİ) --
  const renderWiki = () => (
    <div className="animate-in fade-in duration-500">
        <div className="grid grid-cols-4 gap-6">
            <div className="col-span-1 space-y-2">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">KATEGORİLER</p>
                {['Tüm Dokümanlar', 'DevOps & Altyapı', 'Backend Standartları', 'Frontend Kütüphanesi', 'Güvenlik Protokolleri'].map((cat, i) => (
                    <button key={i} className={`w-full text-left px-3 py-2 rounded-lg text-sm ${i === 0 ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-100'}`}>
                        {cat}
                    </button>
                ))}
            </div>
            <div className="col-span-3 grid grid-cols-2 gap-4">
                {WIKI_ARTICLES.map(article => (
                    <Card key={article.id} className="p-5 hover:border-indigo-300 transition-colors cursor-pointer group">
                        <div className="flex justify-between items-start mb-3">
                            <div className="p-2 bg-slate-100 rounded-lg text-slate-600 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                                <FileText size={20}/>
                            </div>
                            <span className="text-[10px] bg-slate-100 text-slate-500 px-2 py-1 rounded-full">{article.category}</span>
                        </div>
                        <h4 className="font-bold text-slate-800 mb-2 line-clamp-1 group-hover:text-indigo-700 transition-colors">{article.title}</h4>
                        <div className="flex items-center justify-between text-xs text-slate-400 mt-4">
                            <span>Yazar: {article.author}</span>
                            <span className="flex items-center gap-1"><Clock size={12}/> {article.readTime}</span>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    </div>
  );

  // -- 6. FORUM MODÜLÜ (YENİ) --
  const renderForum = () => (
    <div className="animate-in fade-in duration-500">
        <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-slate-800">Yazılımcı Topluluğu</h3>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800">Yeni Konu Aç</button>
        </div>
        <div className="space-y-3">
            {FORUM_TOPICS.map(topic => (
                <Card key={topic.id} className="p-4 hover:bg-slate-50 transition-colors flex gap-4">
                    <div className="flex flex-col items-center justify-center min-w-[60px] text-slate-500">
                        <ThumbsUp size={18}/>
                        <span className="text-sm font-bold mt-1">{Math.floor(topic.views / 10)}</span>
                    </div>
                    <div className="flex-1">
                        <h4 className="text-base font-semibold text-indigo-700 hover:underline cursor-pointer">{topic.title}</h4>
                        <div className="flex gap-2 mt-2">
                            {topic.tags.map(tag => (
                                <span key={tag} className="text-[10px] bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded border border-indigo-100 flex items-center gap-1">
                                    <Hash size={10}/> {tag}
                                </span>
                            ))}
                        </div>
                        <div className="mt-2 text-xs text-slate-400 flex items-center gap-4">
                            <span>Gönderen: <span className="text-slate-600 font-medium">{topic.author}</span></span>
                            <span className="flex items-center gap-1"><MessageCircle size={12}/> {topic.replies} Yanıt</span>
                            <span className="flex items-center gap-1"><Activity size={12}/> {topic.views} Görüntülenme</span>
                        </div>
                    </div>
                    <div className="flex items-center">
                        <ChevronRight className="text-slate-300"/>
                    </div>
                </Card>
            ))}
        </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800 font-sans">
      {/* Üst Header */}
      <header className="bg-white border-b border-slate-200 h-16 px-6 flex items-center justify-between sticky top-0 z-20 shadow-sm">
        <div className="flex items-center gap-3">
            <div className="bg-red-600 w-9 h-9 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-red-200 shadow-lg">C</div>
            <div>
                <h1 className="text-sm font-bold leading-tight text-slate-900">YAZILIM DAİRE BAŞKANLIĞI</h1>
                <p className="text-[10px] text-slate-500 tracking-wider font-medium">KURUMSAL PORTAL v2.0</p>
            </div>
        </div>
        <div className="flex items-center gap-5">
            <div className="relative hidden md:block">
                 <input type="text" placeholder="Genel arama yapın..." className="pl-9 pr-4 py-1.5 bg-slate-100 border-transparent focus:bg-white focus:border-indigo-300 focus:ring-0 rounded-full text-sm w-64 transition-all"/>
                 <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16}/>
            </div>
            <div className="h-6 w-px bg-slate-200"></div>
            <button className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full transition-colors">
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
                <MessageSquare size={20} />
            </button>
            <div className="flex items-center gap-3 pl-2">
                <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold text-slate-700">Admin User</p>
                    <p className="text-xs text-slate-500">Yazılım Müdürü</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden">
                    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix" alt="User" />
                </div>
            </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-slate-900 text-slate-300 min-h-[calc(100vh-64px)] hidden md:block flex-shrink-0">
            <div className="p-4 sticky top-16">
                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 pl-3 mt-2">YÖNETİM</p>
                <nav className="space-y-1">
                    {[
                        { id: 'dashboard', icon: Home, label: 'Genel Bakış' },
                        { id: 'projects', icon: Server, label: 'Proje Envanteri' },
                        { id: 'team', icon: Users, label: 'Ekip & İzinler' },
                        { id: 'calendar', icon: Calendar, label: 'Toplantı & Eğitim' }
                    ].map((item) => (
                        <button 
                            key={item.id}
                            onClick={() => setActiveTab(item.id as TabType)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${activeTab === item.id ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/50 translate-x-1' : 'hover:bg-slate-800 hover:text-white'}`}
                        >
                            <item.icon size={18} /> {item.label}
                        </button>
                    ))}
                </nav>

                <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-4 mt-8 pl-3">BİLGİ BANKASI</p>
                <nav className="space-y-1">
                     <button 
                        onClick={() => setActiveTab('wiki')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${activeTab === 'wiki' ? 'bg-indigo-600 text-white translate-x-1' : 'hover:bg-slate-800 hover:text-white'}`}
                     >
                        <BookOpen size={18} /> Wiki & Docs
                    </button>
                    <button 
                        onClick={() => setActiveTab('forum')}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 ${activeTab === 'forum' ? 'bg-indigo-600 text-white translate-x-1' : 'hover:bg-slate-800 hover:text-white'}`}
                    >
                        <MessageSquare size={18} /> Yazılımcı Forumu
                    </button>
                </nav>
                
                {/* Alt Kısım - Sistem Durumu */}
                <div className="mt-12 p-4 bg-slate-800/50 rounded-xl border border-slate-700">
                    <div className="flex items-center gap-2 text-xs text-emerald-400 font-bold mb-1">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                        Sistemler Online
                    </div>
                    <div className="text-[10px] text-slate-500">Database: Stable (12ms)</div>
                </div>
            </div>
        </aside>

        {/* Ana Sahne */}
        <main className="flex-1 p-8 bg-slate-100 min-h-[calc(100vh-64px)]">
            <div className="max-w-6xl mx-auto">
                <div className="mb-8 flex justify-between items-end">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-800">
                            {activeTab === 'dashboard' && 'Yönetim Paneli'}
                            {activeTab === 'projects' && 'Proje Portföyü'}
                            {activeTab === 'team' && 'İnsan Kaynakları'}
                            {activeTab === 'calendar' && 'Etkinlik Takvimi'}
                            {activeTab === 'wiki' && 'Dokümantasyon'}
                            {activeTab === 'forum' && 'Yazılımcı Ağı'}
                        </h2>
                        <p className="text-slate-500 text-sm mt-1">
                            {activeTab === 'dashboard' ? 'Günlük operasyonel metrikler ve özet rapor.' : 'Kurumsal kaynakları buradan yönetebilirsiniz.'}
                        </p>
                    </div>
                    <div className="text-xs font-mono text-slate-400">Son Güncelleme: Bugün 14:30</div>
                </div>

                {activeTab === 'dashboard' && renderDashboard()}
                {activeTab === 'projects' && renderProjectInventory()}
                {activeTab === 'team' && renderTeam()}
                {activeTab === 'calendar' && renderCalendar()}
                {activeTab === 'wiki' && renderWiki()}
                {activeTab === 'forum' && renderForum()}
            </div>
        </main>
      </div>
    </div>
  );
}