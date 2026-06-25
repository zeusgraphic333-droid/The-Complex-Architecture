precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;

varying vec2 vUv;

// Hash function
float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453123);
}

// Morgan McGuire's 2D Noise
float noise(vec2 x) {
    vec2 i = floor(x);
    vec2 f = fract(x);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

// Fractional Brownian Motion
float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 5; i++) {
        value += amplitude * noise(p * frequency);
        p *= mat2(1.6, -1.2, 1.2, 1.6);
        amplitude *= 0.5;
        frequency *= 2.0;
    }
    return value;
}

// Domain warping for organic biological motion
float pattern(vec2 p) {
    vec2 q = vec2(
        fbm(p + vec2(0.0, 0.0)),
        fbm(p + vec2(5.2, 1.3))
    );

    // incorporate uTime for continuous flow and uScroll for user-driven movement
    vec2 r = vec2(
        fbm(p + 4.0 * q + vec2(1.7, 9.2) + uTime * 0.15 + uScroll * 0.5),
        fbm(p + 4.0 * q + vec2(8.3, 2.8) - uTime * 0.12)
    );

    return fbm(p + 4.0 * r);
}

void main() {
    vec2 uv = vUv;
    // Scale coordinate space for cellular appearance
    vec2 p = uv * 3.0;
    
    // Scroll shifts the microscopic view
    p.y += uScroll * 1.5;
    
    float f = pattern(p);
    
    // Obsidian / Blood palette
    vec3 col1 = vec3(0.01, 0.005, 0.005); // Deep obsidian / coagulated red
    vec3 col2 = vec3(0.15, 0.02, 0.02);   // Dark blood
    vec3 col3 = vec3(0.4, 0.05, 0.08);    // Arterial highlight
    vec3 col4 = vec3(0.7, 0.1, 0.15);     // Oxygenated edge
    
    // Mix base colors
    vec3 color = mix(col1, col2, clamp(f * f * 4.0, 0.0, 1.0));
    color = mix(color, col3, clamp((f - 0.4) * 3.0, 0.0, 1.0));
    color = mix(color, col4, clamp((f - 0.7) * 4.0, 0.0, 1.0));
    
    // Extrude cellular membrane edges
    float membrane = smoothstep(0.45, 0.5, f) - smoothstep(0.5, 0.55, f);
    color += col4 * membrane * 0.8;
    
    // Deep Vignette
    float vignette = smoothstep(1.4, 0.2, length(uv - 0.5));
    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
}
