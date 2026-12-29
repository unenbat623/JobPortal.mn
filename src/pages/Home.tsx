import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Building2, LayoutGrid, Briefcase } from 'lucide-react';
import { JobCard } from '@/components/JobCard';
import { useJobs } from '@/contexts/JobContext';

export default function Home() {
  const navigate = useNavigate();
  const { jobs } = useJobs();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCity, setSelectedCity] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');

  const handleSearch = () => {
    const params = new URLSearchParams();
    if (searchTerm) params.append('search', searchTerm);
    if (selectedCity) params.append('city', selectedCity);
    if (selectedCategory) params.append('category', selectedCategory);
    navigate(`/jobs?${params.toString()}`);
  };

  const approvedJobs = jobs.filter(job => job.status === 'approved');
  const latestJobs = approvedJobs.slice(0, 6);

  const companies = [
    { name: 'Цэнхэр Дусал Финтек', logo: '🏦' },
    { name: 'Гурван Зул Санхүү', logo: '🪔' },
    { name: 'Алтан Унжлага Групп', logo: '🏗️' },
    { name: 'Кодын Үүр Системс', logo: '💻' },
    { name: 'Тэнгэрийн Утас', logo: '📱' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative py-20 px-4" style={{ background: 'var(--hero-gradient)' }}>
        <div className="container mx-auto max-w-4xl text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Монголын ажлын сан
          </h1>
          <p className="text-xl text-white/90 mb-12">
            Ажлаа хот, ангилал, цалингаар нь хялбар хайгаарай.
          </p>

          {/* Search Box */}
          <div className="bg-card rounded-xl shadow-2xl p-6 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Input
                placeholder="Ажлын нэр, түлхүүр үг..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="md:col-span-1"
              />
              <Select value={selectedCity} onValueChange={setSelectedCity}>
                <SelectTrigger>
                  <SelectValue placeholder="Хот сонгох" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Бүх хот</SelectItem>
                  <SelectItem value="Улаанбаатар">Улаанбаатар</SelectItem>
                  <SelectItem value="Дархан">Дархан</SelectItem>
                  <SelectItem value="Эрдэнэт">Эрдэнэт</SelectItem>
                </SelectContent>
              </Select>
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Ангилал сонгох" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Бүх ангилал</SelectItem>
                  <SelectItem value="IT">IT</SelectItem>
                  <SelectItem value="Маркетинг">Маркетинг</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Санхүү">Санхүү</SelectItem>
                  <SelectItem value="Үйлчилгээ">Үйлчилгээ</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button onClick={handleSearch} size="lg" className="w-full">
              <Search className="mr-2 h-5 w-5" />
              Ажлын зар хайх
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <Briefcase className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{approvedJobs.length}</h3>
              <p className="text-muted-foreground">Ажлын зар</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 text-accent mb-4">
                <Building2 className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{new Set(approvedJobs.map(j => j.company)).size}</h3>
              <p className="text-muted-foreground">Компани</p>
            </div>
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 text-primary mb-4">
                <LayoutGrid className="h-8 w-8" />
              </div>
              <h3 className="text-3xl font-bold mb-2">{new Set(approvedJobs.map(j => j.category)).size}</h3>
              <p className="text-muted-foreground">Ангилал</p>
            </div>
          </div>
        </div>
      </section>

      {/* Latest Jobs */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Шинэ ажлын зарууд</h2>
              <p className="text-muted-foreground">Саяхан нэмэгдсэн ажлын байр</p>
            </div>
            <Button variant="outline" onClick={() => navigate('/jobs')}>
              Бүгдийг үзэх
            </Button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        </div>
      </section>

      {/* Top Companies */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-2">Жишээ компаниуд</h2>
            <p className="text-muted-foreground">Сайтын боломжийг харуулах зохиомол нэрс</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {companies.map((company) => (
              <div
                key={company.name}
                className="bg-card rounded-lg p-6 text-center hover:shadow-lg transition-all cursor-pointer"
              >
                <div className="text-5xl mb-3">{company.logo}</div>
                <p className="font-semibold">{company.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4" style={{ background: 'var(--hero-gradient)' }}>
        <div className="container mx-auto max-w-3xl text-center text-white">
          <h2 className="text-4xl font-bold mb-6">Та ажил олгогч уу?</h2>
          <p className="text-xl mb-8 text-white/90">
            Зараа нийтэлж, ирсэн анкетуудаа нэг дороос хараарай
          </p>
          <Button size="lg" variant="secondary" onClick={() => navigate('/pricing')}>
            Ажлын зар нийтлэх
          </Button>
        </div>
      </section>
    </div>
  );
}
