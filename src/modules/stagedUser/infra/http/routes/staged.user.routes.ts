import { SecureRouteBuilder } from "../../../../../shared/infra/http/routes/SecureRouteBuilder.js";

// Controllers
import { registerStagedUserController } from "../../../useCases/RegisterStagedUser/index.js";
import { checkVerificationCodeStageUserController } from "../../../useCases/CheckVerificationCodeStagedUser/index.js";
import { sendVerificationCodeToEmailAgainController } from "../../../useCases/SendVerificationCodeToEmailAgain/index.js";

// Schemas
import { registerStagedUserSchema } from "../zodSchemas/RegisterStagedUserSchema.js";
import { confirmRegistrationSchema } from "../zodSchemas/ConfirmRegistrationSchema.js";
import { sendEmailAgainSchema } from "../zodSchemas/SendEmailAgainSchema.js";

const stagedUserRouteBuilder = new SecureRouteBuilder();

stagedUserRouteBuilder.build({
    method: 'post',
    path: '/create-staged-user',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    schema: registerStagedUserSchema,
    handler: registerStagedUserController
});

stagedUserRouteBuilder.build({
    method: 'post',
    path: '/confirm-registration',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    schema: confirmRegistrationSchema,
    handler: checkVerificationCodeStageUserController
});

stagedUserRouteBuilder.build({
    method: 'post',
    path: '/send-email-again',
    security: 'PUBLIC',
    roles: 'PUBLIC',
    schema: sendEmailAgainSchema,
    handler: sendVerificationCodeToEmailAgainController
});

export const stagedUserRoutes = stagedUserRouteBuilder.getRouter();