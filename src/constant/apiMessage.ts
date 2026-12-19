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
  USER: {
    GET_ALL: msg.api_user_get_all(),
    GET_STATS: msg.api_user_get_stats(),
    GET_DETAILS: msg.api_user_get_details(),
    GET_ALL_FOR_SEARCH: msg.api_user_get_all_for_search(),
    PROFILE_IMAGE_NOT_FOUND: msg.api_user_profile_image_not_found(),
    NOT_UPDATE_PROFILE: msg.api_user_not_update_profile(),
    PROFILE_UPDATE: msg.api_user_profile_update(),
    UPDATE: msg.api_user_update(),
    BAN: msg.api_user_ban(),
    UNBAN: msg.api_user_unban(),
    NOT_FOUND: msg.api_user_not_found(),
    NOT_MATCHED: msg.api_user_not_matched(),
    EXPORT: msg.api_user_export(),
    PERMISSION: {
      GET_ALL: msg.api_user_permission_get_all(),
    },
    ROLE: {
      GET_ALL: msg.api_user_role_get_all(),
      CREATE: msg.api_user_role_create(),
      EXIST: msg.api_user_role_exist(),
      DELETE: msg.api_user_role_delete(),
      UPDATE: msg.api_user_role_update(),
      NOT_FOUND: msg.api_user_role_not_found(),
    },
  },
});
