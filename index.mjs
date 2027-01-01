// Share the same classes as require(), including for instanceof checks.
import statechart from './build/umd/index.js';

export const { Machine, State, Node } = statechart;
export default statechart.default;
