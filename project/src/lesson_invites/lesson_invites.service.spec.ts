import { Test, TestingModule } from '@nestjs/testing';
import { LessonInvitesService } from './lesson_invites.service';

describe('LessonInvitesService', () => {
  let service: LessonInvitesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [LessonInvitesService],
    }).compile();

    service = module.get<LessonInvitesService>(LessonInvitesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
