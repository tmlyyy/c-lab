// Each frame names the corresponding reasoning step and shows the state of example one.
const frame = (step, values, active) => ({step, values, active});
const visits = (cells, key, counts) => counts.map((count, index) =>
  frame(1, {cells, index, [key]: count}, ['cells', index]));

export const traces = {
  lab_ready: [frame(0, {message: 'Lab bench ready'}), frame(1, {length: 16}), frame(2, {stdout: 'Lab bench ready\n'})],
  session_units: [frame(0, {stations: 3, per_station: 4, units: 12}), frame(1, {units: 12, setup: 2}), frame(2, {return: 14})],
  spare_slots: [frame(0, {occupied: 3, capacity: 8}), frame(1, {'occupied >= capacity': false}), frame(2, {return: 5})],
  cooling_band: [frame(0, {value: -2, low: 0}), frame(0, {'value < low': true, return: -1})],
  pulse_total: [frame(0, {total: 0}), ...[2, 6, 12].map((total, i) => frame(1, {round: i + 1, total})), frame(2, {return: 12})],
  sample_label: [frame(0, {mark: 'C'}), frame(0, {"'A' <= mark && mark <= 'F'": true, return: 2})],
  label_segments: [frame(0, {count: 0}), ...visits([...('red-blue')], 'count', [1,1,1,1,2,2,2,2]), frame(2, {return: 2})],
  longest_stable_span: [frame(0, {current: 0, longest: 0}), ...[1, 2, 0, 1, 2, 3].map((current, index) => frame(1, {values: [2, 3, 9, 4, 5, 6], index, current, longest: [1, 2, 2, 2, 2, 3][index]}, ['values', index])), frame(2, {longest: 3, return: 3})],
  limit_reading: [frame(0, {reading: '&value', value: -4}), frame(1, {reading: '&value', low: 0, '*reading': -4}), frame(2, {reading: '&value', '*reading': 0, value: 0})],
  copy_adjusted_readings: [frame(0, {values: [7,2], count: 2}), frame(1, {offset: 3, copy: ['?', '?']}), frame(2, {copy: [10,'?']}, ['copy',0]), frame(2, {copy: [10,5], return: '&copy[0]'}, ['copy',1])],
  first_reading_at_least: [frame(0, {start: 0, end: 5}), ...[[0,5,2],[0,2,1],[0,1,0]].map(([start,end,middle]) => frame(1, {values:[1,3,3,3,8], start, end, middle, threshold: 3, qualifies: middle > 0}, ['values',middle])), frame(2, {return: 1})],
  append_log_entry: [frame(0, {head:'NULL', 'entry.value':8, 'entry.next':'NULL'}), frame(1, {head:'NULL', return:'&entry', values:[8]})],
};
