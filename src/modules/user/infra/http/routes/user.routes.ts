import { SecureRouteBuilder } from "../../../../../shared/infra/http/routes/SecureRouteBuilder.js";
import { UserRole } from "../../../entities/user.js";

import { loginController } from "../../../useCases/login/index.js";
import { isLoggedInController } from "../../../useCases/isLoggedIn/index.js";
import { logoutController } from "../../../useCases/logout/index.js";
import { getUsersDataController } from "../../../useCases/getUsersData/index.js";
import { registerEmployeeController } from "../../../useCases/registerEmployee/index.js";
import { setPermanentPasswordController } from "../../../useCases/setPermanentPassword/index.js";
import { forgotPasswordSendEmailController } from "../../../useCases/forgotPassword/forgotPasswordSendEmail/index.js";
import { forgotPasswordVerifyResetPasswordTokenController } from "../../../useCases/forgotPassword/forgotPasswordVerifyResetPasswordToken/index.js";
import { getPendingDevicesController } from "../../../useCases/deviceUseCases/getPendingDevices/index.js";
import { approveDeviceByManagerController } from "../../../useCases/deviceUseCases/approveDeviceByManager/index.js";

import { registerEmployeeSchema } from "../zodSchemas/RegisterEmployeeSchema.js";
import { getUsersDataSchema } from "../zodSchemas/GetUsersDataSchema.js";
import { loginSchema } from "../zodSchemas/LoginSchema.js";
import { forgotPasswordSendEmailSchema } from "../zodSchemas/ForgotPasswordSendEmailSchema.js";
import { forgotPasswordVerifyResetTokenSchema } from "../zodSchemas/ForgotPasswordVerifyResetTokenSchema.js";
import { confirmDeviceSchema } from "../zodSchemas/ConfirmDeviceSchema.js";
import { approveDeviceByManagerSchema } from "../zodSchemas/ApproveDeviceByManagerSchema.js";
import { setPermanentPasswordSchema } from "../zodSchemas/SetPermanentPasswordSchema.js";
import { updateUserNameSchema } from "../zodSchemas/UpdateUserNameSchema.js";
import { updateUserPasswordSchema } from "../zodSchemas/UpdateUserPasswordSchema.js";
import { updateUserStatusSchema } from "../zodSchemas/UpdateUserStatusSchema.js";
import { unauthorizeDeviceSchema } from "../zodSchemas/UnauthorizeDeviceSchema.js";

import { confirmDeviceController } from "../../../useCases/deviceUseCases/confirmDevice/index.js";
import { updateUserNameController } from "../../../useCases/updateUserName/index.js";
import { updateUserPasswordController } from "../../../useCases/updateUserPassword/index.js";
import { updateUserStatusController } from "../../../useCases/udateUserStatus/index.js";
import { unauthorizeDeviceController } from "../../../useCases/deviceUseCases/unauthorizeDevice/index.js";

const userRouteBuilder = new SecureRouteBuilder();

userRouteBuilder.build({
    method: 'post',
    path: '/login',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    schema: loginSchema,
    handler: loginController
});

userRouteBuilder.build({
    method: 'post',
    path: '/forgot-password-send-email',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    schema: forgotPasswordSendEmailSchema,
    handler: forgotPasswordSendEmailController
})

userRouteBuilder.build({
    method: 'post',
    path: '/forgot-password-verify-reset-token',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    schema: forgotPasswordVerifyResetTokenSchema,
    handler: forgotPasswordVerifyResetPasswordTokenController
})

userRouteBuilder.build({
    method: 'post',
    path: '/confirm-device',
    security: 'REQUIRE_PRE_AUTH',
    roles: 'PUBLIC',
    schema: confirmDeviceSchema,
    handler: confirmDeviceController
}),

userRouteBuilder.build({
    method: 'get',
    path: '/is-logged-in',
    security: 'REQUIRE_AUTH',
    roles: 'PUBLIC',
    handler: isLoggedInController
});

userRouteBuilder.build({
    method: 'post',
    path: '/logout',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    handler: logoutController
});

userRouteBuilder.build({
    method: 'get',
    path: '/get-all-users-data',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: getUsersDataSchema,
    handler: getUsersDataController
});

userRouteBuilder.build({
    method: 'get',
    path: '/pending-authorization-devices',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    handler: getPendingDevicesController
});

userRouteBuilder.build({
    method: 'post',
    path: '/approve-pending-device',
    security: 'REQUIRE_STORE',
    roles: [UserRole.GESTOR],
    schema: approveDeviceByManagerSchema,
    handler: approveDeviceByManagerController
});

userRouteBuilder.build({
    method: 'post',
    path: '/change-my-password',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: 'PUBLIC',
    schema: setPermanentPasswordSchema,
    handler: setPermanentPasswordController
});

userRouteBuilder.build({
    method: 'patch',
    path: '/update-name/:target_user_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateUserNameSchema,
    handler: updateUserNameController
})

userRouteBuilder.build({
    method: 'patch',
    path: '/update-password/:target_user_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateUserPasswordSchema,
    handler: updateUserPasswordController
})

userRouteBuilder.build({
    method: 'patch',
    path: '/update-status/:target_user_id',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: updateUserStatusSchema,
    handler: updateUserStatusController
})

userRouteBuilder.build({
    method: 'post',
    path: '/register-employee',
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: registerEmployeeSchema,
    handler: registerEmployeeController
});

userRouteBuilder.build({
    method: 'delete',
    path: `/unauthorize-device/:user_id_target/:device_id`,
    security: 'REQUIRE_ACTIVE_SUBSCRIPTION',
    roles: [UserRole.GESTOR],
    schema: unauthorizeDeviceSchema,
    handler: unauthorizeDeviceController
})

export const userRoutes = userRouteBuilder.getRouter();