import { Test, TestingModule } from '@nestjs/testing';
import { LessonInvitesController } from './lesson_invites.controller';
import { LessonInvitesService } from './lesson_invites.service';

describe('LessonInvitesController', () => {
  let controller: LessonInvitesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [LessonInvitesController],
      providers: [LessonInvitesService],
    }).compile();

    controller = module.get<LessonInvitesController>(LessonInvitesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
