import type { Page } from './types';
import { introductionPage } from './content/introduction';
import { whoIsThisForPage } from './content/whoIsThisFor';
import { roadmapPage } from './content/roadmap';
import { setupAndToolingPage } from './content/setupAndTooling';
import { jsVsTsPage } from './content/jsVsTs';
import { typeAnnotationsPage } from './content/typeAnnotations';
import { typeInferencePage } from './content/typeInference';
import { interfacesPage } from './content/interfaces';
import { typeAliasesPage } from './content/typeAliases';
import { enumsPage } from './content/enums';
import { functionsInTypescriptPage } from './content/functionsInTypescript';
import { advancedObjectArrayTypesPage } from './content/advancedObjectArrayTypes';
import { classesInTypescriptPage } from './content/classesInTypescript';
import { genericFunctionsPage } from './content/genericFunctions';
import { genericInterfacesAndClassesPage } from './content/genericInterfacesAndClasses';
import { genericConstraintsPage } from './content/genericConstraints';
import { unionIntersectionLiteralTypesPage } from './content/unionIntersectionLiteralTypes';
import { typeGuardsAndNarrowingPage } from './content/typeGuardsAndNarrowing';
import { utilityTypesPage } from './content/utilityTypes';
import { advancedTypeManipulationPage } from './content/advancedTypeManipulation';
import { modulesAndNamespacesPage } from './content/modulesAndNamespaces';
import { declarationFilesPage } from './content/declarationFiles';
import { decoratorsPage } from './content/decorators';
import { tsconfigExplainedPage } from './content/tsconfigExplained';
import { toolingAndCompilationPage } from './content/toolingAndCompilation';
import { variablesPage } from './content/variables';
import { operatorsAndControlFlowPage } from './content/operatorsAndControlFlow';
import { functionsAndScopePage } from './content/functionsAndScope';
import { objectsAndArraysPage } from './content/objectsAndArrays';
import { modernEs6FeaturesPage } from './content/modernEs6Features';
import { asynchronousJsPage } from './content/asynchronousJs';
import { eventLoopPage } from './content/eventLoop';
import { iteratorsAndGeneratorsPage } from './content/iteratorsAndGenerators';
import { advancedAsyncPatternsPage } from './content/advancedAsyncPatterns';
import { domManipulationPage } from './content/domManipulation';
import { eventsPage } from './content/events';
import { browserApisStoragePage } from './content/browserApisStorage';
import { advancedObserversWorkersPage } from './content/advancedObserversWorkers';
import { errorHandlingPage } from './content/errorHandling';
import { debuggingTechniquesPage } from './content/debuggingTechniques';
import { functionalProgrammingPage } from './content/functionalProgramming';
import { advancedFunctionalPatternsPage } from './content/advancedFunctionalPatterns';
import { designPatternsPage } from './content/designPatterns';
import { memoryManagementPage } from './content/memoryManagement';
import { migratingJsToTsPage } from './content/migratingJsToTs';
import { tsWithNodePage } from './content/tsWithNode';
import { tsWithReactPage } from './content/tsWithReact';
import { typeSafeApiPage } from './content/typeSafeApi';
import { typedStateManagementPage } from './content/typedStateManagement';
import { designPatternsTsPage } from './content/designPatternsTs';
import { dependencyInjectionPage } from './content/dependencyInjection';
import { mixinsTsPage } from './content/mixinsTs';
import { strongTypingRealWorldPage } from './content/strongTypingRealWorld';
import { promisesJsVsTsPage } from './content/promisesJsVsTs';
import { apiRequestJsVsTsPage } from './content/apiRequestJsVsTs';
import { classInheritanceJsVsTsPage } from './content/classInheritanceJsVsTs';
import { realWorldSnippetsJsVsTsPage } from './content/realWorldSnippetsJsVsTs';
import { guidelinePage } from './content/guideline';

export const GETTING_STARTED_PAGES: Page[] = [
  introductionPage,
  whoIsThisForPage,
  roadmapPage,
  setupAndToolingPage,
  jsVsTsPage,
];

export const JS_PAGES: Page[] = [
  variablesPage,
  operatorsAndControlFlowPage,
  functionsAndScopePage,
  objectsAndArraysPage,
  modernEs6FeaturesPage,
  asynchronousJsPage,
  eventLoopPage,
  iteratorsAndGeneratorsPage,
  advancedAsyncPatternsPage,
  domManipulationPage,
  eventsPage,
  browserApisStoragePage,
  advancedObserversWorkersPage,
  errorHandlingPage,
  debuggingTechniquesPage,
  functionalProgrammingPage,
  advancedFunctionalPatternsPage,
  designPatternsPage,
  memoryManagementPage,
];

export const TS_PAGES: Page[] = [
  typeAnnotationsPage,
  typeInferencePage,
  interfacesPage,
  typeAliasesPage,
  enumsPage,
  functionsInTypescriptPage,
  advancedObjectArrayTypesPage,
  classesInTypescriptPage,
  genericFunctionsPage,
  genericInterfacesAndClassesPage,
  genericConstraintsPage,
  unionIntersectionLiteralTypesPage,
  typeGuardsAndNarrowingPage,
  utilityTypesPage,
  advancedTypeManipulationPage,
  modulesAndNamespacesPage,
  declarationFilesPage,
  decoratorsPage,
  tsconfigExplainedPage,
  toolingAndCompilationPage,
];

export const PROJECT_INTEGRATION_PAGES: Page[] = [
  migratingJsToTsPage,
  tsWithNodePage,
  tsWithReactPage,
  typeSafeApiPage,
  typedStateManagementPage,
];

export const PATTERNS_PAGES: Page[] = [
  designPatternsTsPage,
  dependencyInjectionPage,
  mixinsTsPage,
  strongTypingRealWorldPage,
];

export const JS_TS_COMPARISONS_PAGES: Page[] = [
  promisesJsVsTsPage,
  apiRequestJsVsTsPage,
  classInheritanceJsVsTsPage,
  realWorldSnippetsJsVsTsPage,
];

export const CONTRIBUTING_PAGES: Page[] = [
  guidelinePage,
];

export const ALL_PAGES: Page[] = [
  ...GETTING_STARTED_PAGES,
  ...JS_PAGES,
  ...TS_PAGES,
  ...PROJECT_INTEGRATION_PAGES,
  ...PATTERNS_PAGES,
  ...JS_TS_COMPARISONS_PAGES,
  ...CONTRIBUTING_PAGES,
];
