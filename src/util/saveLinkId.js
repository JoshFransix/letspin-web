const STORAGE_ATTRIBUTE = "helikaLinkID";

export function saveLinkId(linkID) {
  if (linkID && linkID.length > 0) {
    localStorage.setItem(STORAGE_ATTRIBUTE, linkID);
  }
}

export function getLinkId() {
  return localStorage.getItem(STORAGE_ATTRIBUTE) || "";
}
