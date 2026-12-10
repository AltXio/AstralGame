<div id="guia-modal" role="dialog" aria-modal="true" aria-labelledby="guia-modal-title"
    class="hidden fixed inset-0 z-50">

    <!-- Overlay -->
    <div id="guia-overlay" class="absolute inset-0 bg-black/75 backdrop-blur-sm"></div>

    <!-- Modal -->
    <div class="relative flex min-h-screen items-center justify-center p-4">
        <div
            class="w-full max-w-[600px] max-h-[90vh] overflow-y-auto rounded-3xl border border-indigo-400/40 bg-[#0f0c46] p-7 shadow-2xl">

            <h2 id="guia-modal-title" class="font-title mb-5 text-center text-3xl text-white">
                Guía alquimista
            </h2>

            <table class="w-full text-left text-[15px] text-slate-100">
                <caption class="sr-only text-base">Tabla de equivalencias entre signos zodiacales, elementos y metales</caption>
                <thead>
                    <tr class="border-b border-white/25 text-sm uppercase tracking-wider text-indigo-200">
                        <th scope="col" class="py-3">Signo</th>
                        <th scope="col" class="py-3">Elemento</th>
                        <th scope="col" class="py-3">Metal</th>
                    </tr>
                </thead>
                <tbody>
                    @foreach ($signos as $signo)
                        <tr class="border-b border-white/15">
                            <th scope="row" class="py-3 font-medium">
                                <div class="flex items-center gap-2.5">
                                    <img src="{{ asset('images/signos/' . $signo->nombre . '.svg') }}"
                                        class="guia-signo-icon" alt="" aria-hidden="true">
                                    <span>{{ $signo->nombre }}</span>
                                </div>
                            </th>

                            <td class="py-3">
                                @switch($signo->id_elemento_alquimico)
                                    @case(1)
                                        <div class="flex items-center gap-2 text-red-300">
                                            <img src="{{ asset('images/elementos/fuego.svg') }}" alt=""
                                                aria-hidden="true" class="guia-elemento-icon">
                                            <span>Fuego</span>
                                        </div>
                                    @break

                                    @case(2)
                                        <div class="flex items-center gap-2 text-blue-300">
                                            <img src="{{ asset('images/elementos/agua.svg') }}" alt=""
                                                aria-hidden="true" class="guia-elemento-icon">
                                            <span>Agua</span>
                                        </div>
                                    @break

                                    @case(3)
                                        <div class="flex items-center gap-2 text-green-300">
                                            <img src="{{ asset('images/elementos/tierra.svg') }}" alt=""
                                                aria-hidden="true" class="guia-elemento-icon">
                                            <span>Tierra</span>
                                        </div>
                                    @break

                                    @case(4)
                                        <div class="flex items-center gap-2 text-yellow-200">
                                            <img src="{{ asset('images/elementos/aire.svg') }}" alt=""
                                                aria-hidden="true" class="guia-elemento-icon">
                                            <span>Aire</span>
                                        </div>
                                    @break
                                @endswitch
                            </td>

                            <td class="py-3">
                                <span>{{ $signo->metal }}</span>
                            </td>
                        </tr>
                    @endforeach
                </tbody>
            </table>

            <div class="mt-6 flex justify-center">
                <button id="close-guia" type="button"
                    class="rounded-full border border-slate-300 px-8 py-3 text-white hover:bg-white/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 transition">
                    Cerrar
                </button>
            </div>
        </div>
    </div>
</div>