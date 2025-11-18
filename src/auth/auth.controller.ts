import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './dto';
import { UserRole } from '../common/enums/user-role.enum';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register/customer')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new customer' })
  @ApiResponse({ status: 201, description: 'Customer registered successfully' })
  async registerCustomer(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto, UserRole.CUSTOMER);
  }

  @Post('register/vendor')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new vendor' })
  @ApiResponse({ status: 201, description: 'Vendor registered successfully' })
  async registerVendor(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto, UserRole.VENDOR);
  }

  @Post('register/rider')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new rider' })
  @ApiResponse({ status: 201, description: 'Rider registered successfully' })
  async registerRider(@Body() registerDto: RegisterDto) {
    return this.authService.register(registerDto, UserRole.RIDER);
  }

  @Post('login')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('refresh')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Refresh access token' })
  @ApiResponse({ status: 200, description: 'Token refreshed successfully' })
  async refreshToken(@Body('refreshToken') refreshToken: string) {
    return this.authService.refreshToken(refreshToken);
  }
}

