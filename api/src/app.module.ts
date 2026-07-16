import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AuthModule } from "./modules/auth/auth.module";
import { PrismaService } from "./platform/prisma.service";
import { SocialModule } from "./modules/social/social.module";

@Module({
	imports: [ConfigModule.forRoot({ isGlobal: true }), AuthModule, SocialModule],
	providers: [PrismaService]
})
export class AppModule {}
