import{a as e}from"./chunk-L5WUWJUF.js";var o="meshUboDeclaration",a=`#ifdef WEBGL2
uniform mat4 world;uniform float visibility;
#else
layout(std140,column_major) uniform;uniform Mesh
{mat4 world;float visibility;};
#endif
#define WORLD_UBO
`;e.IncludesShadersStore[o]||(e.IncludesShadersStore[o]=a);var d={name:o,shader:a};var r="mainUVVaryingDeclaration",n=`#ifdef MAINUV{X}
varying vec2 vMainUV{X};
#endif
`;e.IncludesShadersStore[r]||(e.IncludesShadersStore[r]=n);var c={name:r,shader:n};var t="logDepthDeclaration",i=`#ifdef LOGARITHMICDEPTH
uniform float logarithmicDepthConstant;varying float vFragmentDepth;
#endif
`;e.IncludesShadersStore[t]||(e.IncludesShadersStore[t]=i);var S={name:t,shader:i};export{d as a,c as b,S as c};
