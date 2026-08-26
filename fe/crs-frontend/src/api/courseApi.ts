// path: crs-frontend/src/api/courseApi.ts
// purpose: Re-export courseService cho tinh tuong thich nguoc
import { courseService } from '../features/courses';
export const getCourses = courseService.getCourses;
export default courseService;
