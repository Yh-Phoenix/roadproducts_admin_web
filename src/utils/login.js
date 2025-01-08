import { encrypt, decrypt } from "@/utils/jsencrypt";
import Cookies from "js-cookie";
import { getCodeImg, getPublicKey } from "@/api/login";
import JSEncrypt from "jsencrypt/bin/jsencrypt.min";
import store from "../store";
import router from "../router";
import { setToken } from '@/utils/auth'
import { passwordFreeLogin } from '@/api/login'

export const login = ({ isLookDataAccount, queryUserName }) => {
    // 点记住密码存储 密码
    // Cookies.set("username", '大屏演示', { expires: 120 });
    // Cookies.set("rememberPassword", 'Szjk@2024@', { expires: 120, });
    // Cookies.set("password", encrypt('Szjk@2024@'), { expires: 120 });
    // Cookies.set("rememberMe", true, {
    //     expires: 120,
    // });
    Cookies.set("username", '', { expires: 120 });
    Cookies.set("rememberPassword", '', { expires: 120, });
    Cookies.set("password", encrypt(''), { expires: 120 });
    Cookies.set("rememberMe", false, {
        expires: 120,
    });



    // 获取uuid
    getCodeImg().then((res1) => {
        let uuid = res1.data.uuid;
        // 默认账号密码
        let currentUserName = '大屏演示'
        let currentPassWord = '3*G$TL^h@2im'

        if (isLookDataAccount) {
            // 列表演示的密码和大屏演示密码一样 所以不需要改密码
            currentUserName = '列表演示'
        }
        if (queryUserName) {
            // 如果传了账号过来 就需要走免密码登录接口
            passwordFreeLogin({
                username: queryUserName
            }).then(res => {
                setToken(res.data.access_token)
                store.commit('SET_TOKEN', res.data.access_token)
                // 跳转首页
                router.push({ path: "/" }).catch(() => { });
            })
            return
        }

        // 获取公钥
        getPublicKey().then(res => {
            const encryptor = new JSEncrypt();
            encryptor.setPublicKey(res.data); // 设置公钥
            // 加密
            let encryptPwd = encryptor.encrypt(currentPassWord);

            // 登录
            store.dispatch("Login", { username: currentUserName, password: encryptPwd, uuid }).then(res => {
                // 菜单收缩
                store.dispatch("app/toggleSideBar");

                // 跳转首页
                router.push({ path: "/" }).catch(() => { });
            })



        })


    });







}