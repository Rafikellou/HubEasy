import AnimatedSection from '@/components/AnimatedSection';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { 
  Search, Share2, Mail, Bot, TrendingUp, Clock, Users, 
  Target, BarChart3, CheckCircle, ArrowRight, Zap,
  Brain, MessageSquare, Filter, Calendar, Globe,
  DollarSign, Timer, Star, ChevronDown
} from 'lucide-react';
import {getTranslations} from 'next-intl/server';

export default async function HubEasyAIPage({ params }: { params: { locale: string }}) {
  const t = await getTranslations({ locale: params.locale, namespace: 'HubEasyAI' });

  const aiAgents = [
    {
      name: 'Lucie',
      role: t('lucie_role'),
      description: t('lucie_description'),
      icon: Search,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      capabilities: [
        {
          title: t('lucie_cap1_title'),
          description: t('lucie_cap1_desc')
        },
        {
          title: t('lucie_cap2_title'),
          description: t('lucie_cap2_desc')
        },
        {
          title: t('lucie_cap3_title'),
          description: t('lucie_cap3_desc')
        },
        {
          title: t('lucie_cap4_title'),
          description: t('lucie_cap4_desc')
        }
      ]
    },
    {
      name: 'Théo',
      role: t('theo_role'),
      description: t('theo_description'),
      icon: Share2,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      capabilities: [
        {
          title: t('theo_cap1_title'),
          description: t('theo_cap1_desc')
        },
        {
          title: t('theo_cap2_title'),
          description: t('theo_cap2_desc')
        },
        {
          title: t('theo_cap3_title'),
          description: t('theo_cap3_desc')
        },
        {
          title: t('theo_cap4_title'),
          description: t('theo_cap4_desc')
        }
      ]
    },
    {
      name: 'Anna',
      role: t('anna_role'),
      description: t('anna_description'),
      icon: Mail,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      capabilities: [
        {
          title: t('anna_cap1_title'),
          description: t('anna_cap1_desc')
        },
        {
          title: t('anna_cap2_title'),
          description: t('anna_cap2_desc')
        },
        {
          title: t('anna_cap3_title'),
          description: t('anna_cap3_desc')
        },
        {
          title: t('anna_cap4_title'),
          description: t('anna_cap4_desc')
        }
      ]
    }
  ];

  const benefits = [
    {
      icon: Clock,
      title: t('benefit1_title'),
      description: t('benefit1_desc')
    },
    {
      icon: TrendingUp,
      title: t('benefit2_title'),
      description: t('benefit2_desc')
    },
    {
      icon: Users,
      title: t('benefit3_title'),
      description: t('benefit3_desc')
    },
    {
      icon: DollarSign,
      title: t('benefit4_title'),
      description: t('benefit4_desc')
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-24 md:py-32 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900 text-white overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDYwIDAgTCAwIDAgMCA2MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwgMjU1LCAyNTUsIDAuMSkiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-20"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection animation="slide-right">
              <div className="flex items-center mb-6">
                <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-3 rounded-xl mr-4">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <span className="text-blue-300 font-medium">{t('hero_badge')}</span>
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-thin mb-6 leading-tight">
                {t('hero_title')}
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">{t('hero_title_highlight')}</span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
                {t('hero_subtitle')}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="#agents">
                  <Button 
                    size="lg"
                    className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-4 rounded-full text-lg transition-all duration-300 hover:scale-105 shadow-lg"
                  >
                    {t('hero_cta1')}
                  </Button>
                </Link>
                <Link href={`/${params.locale}/contact`}>
                  <Button 
                    size="lg"
                    variant="ghost"
                    className="bg-transparent border-2 border-white/50 text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-full text-lg transition-all duration-300"
                  >
                    {t('hero_cta2')}
                  </Button>
                </Link>
              </div>
            </AnimatedSection>

            <AnimatedSection animation="slide-left" delay={200}>
              <div className="relative">
                <div className="grid grid-cols-3 gap-4">
                  {aiAgents.map((agent, index) => (
                    <div key={agent.name} className="text-center group">
                      <div className={`flex items-center justify-center w-20 h-20 mx-auto mb-3 rounded-full bg-gradient-to-br ${agent.color} border-4 border-white/20`}>
                        <agent.icon className="w-9 h-9 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="text-sm font-semibold text-white">{agent.name}</h3>
                      <p className="text-xs text-gray-300">{agent.role.split(' ')[0]}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3">
                    <Zap className="w-5 h-5 text-yellow-400 mr-2" />
                    <span className="text-white font-medium">{t('hero_availability')}</span>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Benefits Overview */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t('benefits_title')}
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              {t('benefits_subtitle')}
            </p>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 100}>
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center hover:shadow-xl transition-shadow duration-300">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6">
                    <benefit.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Agents Section */}
      <section id="agents" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {t('agents_title')}
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              {t('agents_subtitle')}
            </p>
          </AnimatedSection>

          <div className="space-y-24">
            {aiAgents.map((agent, index) => (
              <AnimatedSection key={agent.name} animation="fade-up" delay={index * 200}>
                <div className={`relative p-8 md:p-12 rounded-3xl ${agent.bgColor} ${agent.borderColor} border-2`}>
                  
                  {/* Agent Header */}
                  <div className="grid lg:grid-cols-3 gap-8 mb-12">
                    <div className="lg:col-span-1 text-center lg:text-left">
                      <div className={`flex items-center justify-center w-32 h-32 mx-auto lg:mx-0 rounded-full bg-gradient-to-br ${agent.color} border-4 border-white shadow-xl mb-6`}>
                        <agent.icon className="w-14 h-14 text-white" aria-hidden="true" />
                      </div>
                      <h3 className="text-3xl font-bold text-gray-900 mb-2">{agent.name}</h3>
                      <p className="text-lg font-medium text-gray-700 mb-4">{agent.role}</p>
                      <p className="text-gray-600">{agent.description}</p>
                    </div>

                    <div className="lg:col-span-2">
                      {/* Capabilities (unsourced metrics and per-capability figures removed) */}
                      <div className="grid md:grid-cols-2 gap-6">
                        {agent.capabilities.map((capability, capIndex) => (
                          <div key={capIndex} className="bg-white p-6 rounded-xl shadow-md">
                            <h4 className="flex items-center font-semibold text-gray-900 mb-2">
                              <CheckCircle className="w-4 h-4 mr-2 text-green-600 shrink-0" aria-hidden="true" />
                              {capability.title}
                            </h4>
                            <p className="text-gray-600 text-sm">{capability.description}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <AnimatedSection animation="fade-up" className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              {t('how_it_works_title')}
            </h2>
            <p className="text-xl text-gray-600">
              {t('how_it_works_subtitle')}
            </p>
          </AnimatedSection>

          <div className="grid lg:grid-cols-3 gap-12">
            {[
              {
                step: '01',
                title: t('step1_title'),
                description: t('step1_desc'),
                duration: t('step1_duration'),
                icon: Search
              },
              {
                step: '02', 
                title: t('step2_title'),
                description: t('step2_desc'),
                duration: t('step2_duration'),
                icon: Zap
              },
              {
                step: '03',
                title: t('step3_title'),
                description: t('step3_desc'),
                duration: t('step3_duration'),
                icon: TrendingUp
              }
            ].map((step, index) => (
              <AnimatedSection key={index} animation="fade-up" delay={index * 150}>
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6">
                    <step.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="text-4xl font-bold text-gray-300 mb-2">{step.step}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{step.title}</h3>
                  <p className="text-gray-600 mb-4">{step.description}</p>
                  <div className="inline-flex items-center text-blue-600 font-medium">
                    <Clock className="w-4 h-4 mr-2" />
                    {step.duration}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <AnimatedSection animation="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              {t('final_title')}
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              {t('final_subtitle')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href={`/${params.locale}/contact`}>
                <Button 
                  size="lg"
                  className="bg-white text-blue-600 hover:bg-gray-100 px-10 py-4 rounded-full text-lg font-semibold transition-all duration-300 hover:scale-105 shadow-lg"
                >
                  {t('final_cta1')}
                </Button>
              </Link>
              <Link href={`/${params.locale}/cas-clients`}>
                <Button 
                  size="lg"
                  variant="ghost"
                  className="bg-transparent border-2 border-white/70 text-white hover:bg-white hover:text-blue-600 px-10 py-4 rounded-full text-lg transition-all duration-300"
                >
                  {t('final_cta2')}
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </main>
  );
}

