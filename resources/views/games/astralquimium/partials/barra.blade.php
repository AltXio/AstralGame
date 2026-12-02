{{-- Pestañas, botón de ayuda e inventario. Recibe $tab (sistema|laboratorio), $inventario y $guia --}}
<div class="bar">
    <nav class="tabs" aria-label="Secciones">
        <a href="{{ route('game.astralquimium.index') }}" @if ($tab === 'sistema') aria-current="page" @endif>Sistema solar</a>
        <a href="{{ route('game.astralquimium.laboratorio') }}" @if ($tab === 'laboratorio') aria-current="page" @endif>Laboratorio</a>
    </nav>

    <button type="button" class="guia-boton" data-abrir-guia aria-haspopup="dialog">
        <span class="guia-boton-icono" aria-hidden="true">?</span> Cómo jugar
    </button>

    <div class="inv">
        <span>Inventario</span>
        <ul id="inv-list" class="inv-list">
            @forelse ($inventario as $e)
                <li class="chip-sym" title="{{ $e['nombre'] }}" style="--el:{{ $e['color'] }}">{{ $e['simbolo'] }}</li>
            @empty
                <li class="inv-empty" id="inv-empty">Vacío. Descubre elementos en cada planeta.</li>
            @endforelse
        </ul>
    </div>
</div>

@include('games.astralquimium.partials.guia')
