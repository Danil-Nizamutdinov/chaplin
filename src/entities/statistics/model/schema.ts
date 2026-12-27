import * as v from 'valibot';
import { PERIOD } from './constants';

const periodSchema = v.fallback(v.picklist(Object.values(PERIOD)), PERIOD.week);

export const getPeriod = (value: unknown) => v.parse(periodSchema, value);
