export function formatAddress(site) {
  if (!site?.addressLines?.length) return "";
  return site.addressLines.join(", ");
}

export function formatCourseFeeSummary(course) {
  const { badge, suffix } = course.pricing;
  return suffix ? `${badge} ${suffix}` : badge;
}

export function getCourseById(courses, id) {
  return courses.find((c) => c.id === id) ?? null;
}

export function getStaticRoutes(courses) {
  return ["", "/about", "/courses", "/contact", ...courses.map((c) => `/courses/${c.id}`)];
}
