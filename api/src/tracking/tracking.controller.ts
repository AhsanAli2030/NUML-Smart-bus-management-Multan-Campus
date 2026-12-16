import { Body, Controller, Delete, Get, Headers, HttpCode, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { AuthUser, CurrentUser } from '../common/decorators/current-user.decorator';
import { Public } from '../common/decorators/public.decorator';
import { Roles } from '../common/decorators/roles.decorator';
import { ZodValidationPipe } from '../common/zod-validation.pipe';
import { Connect, ConnectSchema, PositionBatch, PositionBatchSchema } from './tracking.schema';
import { TOKEN_PREFIX, TrackingService } from './tracking.service';

const tokenOf = (authorization?: string): string | undefined => {
  const value = authorization?.replace(/^Bearer\s+/i, '').trim();
  return value?.startsWith(TOKEN_PREFIX) ? value : undefined;
};

@ApiTags('tracking')
@Controller('tracking')
export class TrackingController {
  constructor(private tracking: TrackingService) {}

  @Roles('ADMIN', 'TRANSPORT_HEAD')
  @Get('setup')
  setup() {
    return this.tracking.setup();
  }

  @Roles('ADMIN', 'TRANSPORT_HEAD')
  @Get('phones')
  phones() {
    return this.tracking.phones();
  }

  @Roles('ADMIN', 'TRANSPORT_HEAD')
  @Post('phones')
  connect(@CurrentUser() user: AuthUser, @Body(new ZodValidationPipe(ConnectSchema)) body: Connect) {
    return this.tracking.connect(user, body.busId, body.label);
  }

  @Roles('ADMIN', 'TRANSPORT_HEAD')
  @Delete('phones/:id')
  @HttpCode(204)
  disconnect(@Param('id') id: string) {
    return this.tracking.disconnect(id);
  }

  @Get('live')
  live(@CurrentUser() user: AuthUser) {
    return this.tracking.positions(user);
  }

  @Public()
  @Get('session')
  session(@CurrentUser() user: AuthUser | undefined, @Headers('authorization') authorization?: string) {
    return this.tracking.session(tokenOf(authorization), user);
  }

  @Public()
  @Post('positions')
  @HttpCode(200)
  receive(@CurrentUser() user: AuthUser | undefined, @Body(new ZodValidationPipe(PositionBatchSchema)) body: PositionBatch, @Headers('authorization') authorization?: string) {
    return this.tracking.receive(tokenOf(authorization), user, body);
  }
}
