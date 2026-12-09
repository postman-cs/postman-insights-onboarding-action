import {
  parsePostmanRegion,
  parsePostmanStack,
  resolvePostmanEndpoints,
  type PostmanObservabilityEnv,
  type PostmanRegion,
  type PostmanStack
} from '@postman-cs/automation-core';

export { parsePostmanRegion, parsePostmanStack };
export type { PostmanRegion, PostmanStack };

export interface PostmanEndpointProfile {
  apiBaseUrl: string;
  bifrostBaseUrl: string;
  iapubBaseUrl: string;
  observabilityBaseUrl: string;
  observabilityEnv: PostmanObservabilityEnv;
}

function projectEndpointProfile(
  stack: PostmanStack,
  region: PostmanRegion = 'us'
): PostmanEndpointProfile {
  const endpoints = resolvePostmanEndpoints(stack, region);
  return {
    apiBaseUrl: endpoints.apiBaseUrl,
    bifrostBaseUrl: endpoints.bifrostBaseUrl,
    iapubBaseUrl: endpoints.iapubBaseUrl,
    observabilityBaseUrl: endpoints.observabilityBaseUrl,
    observabilityEnv: endpoints.observabilityEnv
  };
}

export const POSTMAN_ENDPOINT_PROFILES: Record<PostmanStack, PostmanEndpointProfile> = {
  prod: projectEndpointProfile('prod', 'us'),
  beta: projectEndpointProfile('beta', 'us')
};

export function resolvePostmanEndpointProfile(
  stack: PostmanStack,
  region: PostmanRegion = 'us'
): PostmanEndpointProfile {
  return projectEndpointProfile(stack, region);
}
