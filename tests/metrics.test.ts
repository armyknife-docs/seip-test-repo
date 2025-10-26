import { MetricsService } from '../src/services/MetricsService';

describe('MetricsService', () => {
  let service: MetricsService;

  beforeEach(() => {
    service = new MetricsService();
  });

  it('should record commits', () => {
    service.recordCommit(10, 5, 2);
    const metrics = service.getMetrics();
    expect(metrics.totalCommits).toBe(1);
    expect(metrics.linesAdded).toBe(10);
  });

  it('should calculate score', () => {
    service.recordCommit(10, 5, 2);
    service.recordPullRequest();
    const score = service.calculateScore();
    expect(score).toBeGreaterThan(0);
  });
});
