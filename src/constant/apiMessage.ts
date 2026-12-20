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
  CONTACT_SUBMISSION: {
    CREATED: msg.api_contact_submission_created(),
    LIST: msg.api_contact_submission_list(),
    DETAILS: msg.api_contact_submission_details(),
    REPLY_SENT: msg.api_contact_submission_reply_sent(),
    REPLY_FAILED: msg.api_contact_submission_reply_failed(),
    STATUS_UPDATED: msg.api_contact_submission_status_updated(),
    NOT_FOUND: msg.api_contact_submission_not_found(),
  },
});
