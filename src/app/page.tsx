'use client';

import { EventCard } from '@/components/EventCard';
import { CustomDateForm } from '@/components/CustomDateForm';
import { TodaySimulationForm } from '@/components/TodaySimulationForm';
import { YearSimulationForm } from '@/components/YearSimulationForm';
import { ResultDisplay } from '@/components/ResultDisplay';
import { useCountdown } from '@/hooks/useCountdown';

export default function Home() {
  const {
    selectedEvent,
    visibleEvents,
    simulatedYear,
    yearEvents,
    enrichedResult,
    handleEventSelect,
    handleCustomSubmit,
    handleTodaySimulationSubmit,
    handleYearSimulation,
    resetYearSimulation,
    handleSuggestion,
  } = useCountdown();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="container mx-auto max-w-4xl px-4 py-8 md:py-10">
        <header className="text-center mb-8 md:mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-3">
            Contador de Dias
          </h1>
          <p className="text-base md:text-lg text-slate-600 max-w-2xl mx-auto">
            Descubra quanto tempo falta para as datas mais especiais do ano
          </p>
        </header>

        <section className="mb-8">
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm p-5 md:p-6">
            <div className="flex flex-col gap-4 mb-5">
              <div className="flex items-center justify-between gap-3 flex-wrap">
                <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">
                  Datas comemorativas
                </h2>

                {yearEvents && (
                  <button
                    type="button"
                    onClick={resetYearSimulation}
                    className="inline-flex items-center rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
                  >
                    Voltar ao início
                  </button>
                )}
              </div>

              <div className="rounded-2xl border border-purple-100 bg-gradient-to-r from-purple-50 via-fuchsia-50 to-pink-50 p-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-slate-800">
                      Simular por ano
                    </p>
                    <p className="text-sm text-slate-600">
                      Escolha um ano para recalcular Natal, Ano Novo e Páscoa.
                    </p>
                    {simulatedYear && (
                      <p className="mt-1 text-sm font-medium text-purple-700">
                        Visualizando eventos de {simulatedYear}
                      </p>
                    )}
                  </div>

                  <div className="w-full md:max-w-xs">
                    <YearSimulationForm onSubmit={handleYearSimulation} />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {visibleEvents.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onSelect={handleEventSelect}
                  isSelected={selectedEvent?.id === event.id}
                />
              ))}
            </div>
          </div>
        </section>

        <div className="flex items-center gap-4 mb-8">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-gray-400 text-sm">ou</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 text-center">
              Data personalizada
            </h2>
            <CustomDateForm onSubmit={handleCustomSubmit} />
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
            <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4 text-center">
              Simular a partir de hoje
            </h2>
            <TodaySimulationForm onSubmit={handleTodaySimulationSubmit} />
          </div>
        </section>

        {enrichedResult ? (
          <section className="max-w-md mx-auto">
            <ResultDisplay
              eventName={enrichedResult.name}
              result={enrichedResult.result}
              onSuggestionClick={selectedEvent?.isRecurring ? handleSuggestion : undefined}
            />
          </section>
        ) : (
          <div className="text-center text-gray-400 py-6">
            <p className="text-base">Selecione uma data para começar</p>
          </div>
        )}
      </div>
    </main>
  );
}