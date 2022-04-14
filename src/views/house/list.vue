<template>
  <div class="list-container">
    <el-divider>展示所有已添加好的房屋信息，可操作查询</el-divider>
    <vab-query-form>
      <el-form
        ref="form"
        :model="queryForm.queryBean"
        :inline="true"
        @submit.native.prevent
      >
        <el-form-item>
          <el-input
            v-model.trim="queryForm.queryBean.estateType"
            placeholder="房源类型"
          />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model.trim="queryForm.queryBean.building"
            placeholder="楼栋号"
          />
        </el-form-item>
        <el-form-item>
          <el-input
            v-model.trim="queryForm.queryBean.estateName"
            placeholder="房源名称"
          />
        </el-form-item>
        <el-form-item>
          <el-button
            icon="el-icon-search"
            type="primary"
            native-type="submit"
            @click="handleQuery"
          >
            查询
          </el-button>
        </el-form-item>
      </el-form>
    </vab-query-form>
    <el-table
      ref="tableSort"
      v-loading="listLoading"
      :data="list"
      :element-loading-text="elementLoadingText"
      :height="height"
      @selection-change="setSelectRows"
    >
      <el-table-column
        show-overflow-tooltip
        prop="estateId"
        label="房源ID"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="projectName"
        label="项目名称"
        width="100"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="estateName"
        label="地产名称"
        width="100"
      ></el-table-column>

      <el-table-column
        show-overflow-tooltip
        label="房屋类型"
        prop="estateType"
        width="120"
      ></el-table-column>

      <el-table-column
        show-overflow-tooltip
        label="楼栋"
        prop="building"
        width="80"
      ></el-table-column>

      <el-table-column
        show-overflow-tooltip
        label="单元"
        prop="unit"
        width="80"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        label="房间号"
        prop="num"
        width="80"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="address"
        label="地址"
      ></el-table-column>
      <el-table-column
        show-overflow-tooltip
        prop="saleStatus"
        label="销售状态"
        :formatter="formatterType"
      ></el-table-column>
      <el-table-column show-overflow-tooltip label="操作">
        <template #default="{ row }">
          <!-- <el-button
            type="primary"
            icon="el-icon-edit"
            @click="handleEdit(row)"
          ></el-button> -->
          <el-button
            type="primary"
            icon="el-icon-connection"
            @click="handleMapTree(row)"
          ></el-button>
          <el-button
            type="danger"
            icon="el-icon-delete"
            @click="handleDelete(row)"
          ></el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination
      :background="background"
      :current-page="queryForm.pageNum"
      :layout="layout"
      :page-size="queryForm.pageSize"
      :total="total"
      @current-change="handleCurrentChange"
      @size-change="handleSizeChange"
    ></el-pagination>
    <set-map-tree ref="tree" @fetch-data="fetchData"></set-map-tree>
  </div>
</template>
<script>
  import { fetchHouseList } from '@/api/house'
  import SetMapTree from './components/SetMapTree.vue'
  import store from '@/store'
  export default {
    name: 'HouseList',
    components: { SetMapTree },
    filters: {
      statusFilter(status) {
        const statusMap = {
          published: 'success',
          draft: 'gray',
          deleted: 'danger',
        }
        return statusMap[status]
      },
    },
    data() {
      return {
        list: [],
        listLoading: true,
        layout: 'total, sizes, prev, pager, next, jumper',
        total: 0,
        background: true,
        selectRows: '',
        elementLoadingText: '正在加载...',
        queryForm: {
          pageNum: 1,
          pageSize: 10,
          queryBean: {},
        },
      }
    },
    computed: {
      height() {
        return this.$baseTableHeight()
      },
    },
    created() {
      this.fetchData()
    },
    mounted() {},
    methods: {
      formatterType(row) {
        let type = row.saleStatus
        switch (type) {
          case '1':
            return '未售'
          case '2':
            return '在售'
          case '3':
            return '已售'
        }
      },
      setSelectRows(val) {
        this.selectRows = val
      },
      handleDelete(row) {
        if (row.estateId) {
          this.$baseConfirm('你确定要删除当前项吗', null, async () => {
            const { msg } = await doDelete({ ids: row.id })
            this.$baseMessage(msg, 'success')
            this.fetchData()
          })
        } else {
          this.$baseMessage('未选中任何行', 'error')
          return false
        }
      },
      handleSizeChange(val) {
        this.queryForm.pageSize = val
        this.fetchData()
      },
      handleCurrentChange(val) {
        this.queryForm.pageNum = val
        this.fetchData()
      },
      //自定义maptree
      handleMapTree(row) {
        this.$refs['tree'].showEdit(row.estateId)
      },
      handleQuery() {
        this.queryForm.pageNum = 1
        this.fetchData()
      },
      async fetchData() {
        this.listLoading = true
        console.log(this.queryForm)
        const { data } = await fetchHouseList(this.queryForm)
        const { body } = data
        console.log(body.data)
        this.list = body.data
        this.$baseNotify('数据获取完毕！', '成功', 'success', 'top-right')
        // data.forEach((item, index) => {})
        this.total = body.totalSize
        setTimeout(() => {
          this.listLoading = false
        }, 500)
      },
    },
  }
</script>
