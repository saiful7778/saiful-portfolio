import * as msg from "#paraglide/messages";

export const getApiMessages = () => ({
  GENERAL: {
    UNAUTHORIZED: msg.api_unauthorized(),
    FORBIDDEN: msg.api_forbidden(),
    BAD_REQUEST: msg.api_bad_request(),
    TOO_MANY_REQUESTS: msg.api_too_many_requests(),
    INPUT_VALIDATION_FAILED: msg.api_input_validation_failed(),
    NOT_FOUND: msg.api_not_found(),
    RESEND: {
      SECRET_NOT_FOUND: msg.api_resend_secret_not_found(),
      BAD_REQUEST: msg.api_resend_bad_request(),
      COMPLETED: msg.api_resend_completed(),
      IGNORED: msg.api_resend_ignored(),
    },
  },
});
