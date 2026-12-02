{{-- Instrucciones del juego en un modal. Lo abre el botón «Cómo jugar» (data-abrir-guia). Recibe $guia --}}
<div id="aq-modal" class="aq-modal" hidden>
    <div class="aq-modal-fondo" data-cerrar></div>

    <div class="aq-modal-caja" role="dialog" aria-modal="true" aria-labelledby="aq-modal-titulo" tabindex="-1">
        <button type="button" class="aq-modal-x" data-cerrar aria-label="Cerrar las instrucciones">×</button>

        <h2 id="aq-modal-titulo">{{ $guia['titulo'] }}</h2>
        <p class="aq-modal-objetivo">{{ $guia['objetivo'] }}</p>

        <h3>Paso a paso</h3>
        <ol class="aq-modal-pasos">
            @foreach ($guia['pasos'] as $paso)
                <li>
                    <strong>{{ $paso['titulo'] }}</strong>
                    <span>{{ $paso['texto'] }}</span>
                </li>
            @endforeach
        </ol>

        <h3>Consejos</h3>
        <ul class="aq-modal-consejos">
            @foreach ($guia['consejos'] as $consejo)
                <li>{{ $consejo }}</li>
            @endforeach
        </ul>

        <div class="aq-modal-pie">
            <button type="button" class="aq-boton-suave" data-repetir>Repetir la guía</button>
            <button type="button" class="aq-boton" data-cerrar>Entendido</button>
        </div>
    </div>
</div>

<script type="application/json" id="aq-guia-tour">@json($guia['tour'])</script>
