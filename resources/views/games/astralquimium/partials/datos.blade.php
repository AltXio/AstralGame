{{-- Atributos data-* que lee astralquimium.js. Recibe $vista, $sesionId y $guia --}}
data-vista="{{ $vista }}"
data-sesion="{{ $sesionId }}"
data-sesion-aviso="{{ route('sesiones.finalizar', '__ID__') }}"
data-usuario="{{ $guia['usuarioId'] }}"
data-guia-nueva="{{ $guia['nueva'] ? '1' : '0' }}"
